import 'fastestsmallesttextencoderdecoder';
import base64Decode from 'fast-base64-decode'
import { decode as base32768Decode } from 'base32768';
import * as fflate from 'fflate';

import { ImportTable, Interop } from './interop.js';
import { ScreepsDotNetExports } from './common.js';
import { MemoryArea, WasmMemoryManager } from './memory.js';
import BaseBindings from './bindings/base.js';
import { getBindings } from './bindings/index.js';
import * as zstddec from './zstddec.js';

const utf8Encoder = new TextEncoder();
const utf8Decoder = new TextDecoder();

class Stdio {
    private readonly _outFunc: (text: string) => void;

    private buffer?: string;

    constructor(outFunc: (text: string) => void) {
        this._outFunc = outFunc;
    }

    public write(memory: WasmMemoryManager, buf: number, buf_len: number): void {
        const buffer = memory.getArrayView(buf, buf_len);
        this.addTextToBuffer(utf8Decoder.decode(buffer));
    }

    private addTextToBuffer(text: string): void {
        if (!this.buffer) {
            this.buffer = text;
        } else {
            this.buffer += text;
        }
        let newlineIdx: number;
        while ((newlineIdx = this.buffer.indexOf('\n')) >= 0) {
            const line = this.buffer.substring(0, newlineIdx).trim();
            this._outFunc(line);
            this.buffer = this.buffer?.substring(newlineIdx + 1);
        }
    }
}

type ScreepsDotNetWasmInstance = WebAssembly.Instance & { exports: ScreepsDotNetExports };

const JSTYPE_TO_ENUM: Readonly<Record<'undefined' | 'string' | 'number' | 'bigint' | 'boolean' | 'object' | 'function' | 'symbol', number>> = {
    undefined: 0,
    string: 1,
    number: 2,
    bigint: 3,
    boolean: 4,
    object: 5,
    function: 6,
    symbol: 7,
};

export function decompressWasm(compressedBytes: Uint8Array, originalSize: number, compression: 'deflate'|'zstd'): Uint8Array {
    if (compression === 'zstd') {
        return zstddec.decompress(compressedBytes, originalSize);
    } else {
        const decompressedBytes = new Uint8Array(originalSize);
        return fflate.inflateSync(compressedBytes, { out: decompressedBytes });
    }
}

export function decodeWasm(encodedWasm: string, originalSize: number, encoding: 'b64'|'b32768'): Uint8Array {
    let bytes: Uint8Array;
    if (encoding == 'b64') {
        bytes = new Uint8Array(originalSize);
        base64Decode(encodedWasm, bytes);
    } else {
        bytes = base32768Decode(encodedWasm);
    }
    return bytes;
}

const EMPTY_ARR: unknown[] = [];

type Env = 'world'|'arena'|'test';

interface WebAssemblyModuleCompileOptions {
    builtins?: string[];
    importedStringConstants?: string[];
}

interface WebAssemblyModuleEx {
    new(bytes: BufferSource, compileOptions?: WebAssemblyModuleCompileOptions): WebAssembly.Module; 
}

export class Bootloader {
    private readonly _env: Env;
    private readonly _envArgs: Record<string, string> = {};
    private readonly _pendingLogs: string[] = [];
    private readonly _deferLogsToTick: boolean;
    private readonly _profileFn: () => number;

    private readonly _stdout: Stdio;
    private readonly _stderr: Stdio;

    private readonly _interop: Interop;
    private readonly _bindings?: BaseBindings;
    private readonly _systemImport: Record<string, (...args: any[]) => unknown>;

    private _wasmModule?: WebAssembly.Module;
    private _wasmInstance?: ScreepsDotNetWasmInstance;
    private _memory?: WasmMemoryManager;
    private _compiled: boolean = false;
    private _started: boolean = false;
    private _monoTime: number = 0;
    private _monoTickTime: number = 0;

    private _inTick: boolean = false;
    private _profilingEnabled: boolean = false;

    public get compiled() { return this._compiled; }
    public get started() { return this._started; }

    public get profilingEnabled() { return this._profilingEnabled; }
    public set profilingEnabled(value) { this._profilingEnabled = value; }

    public get exports() { return this._wasmInstance!.exports; }

    public get envArgs() { return this._envArgs; }

    constructor(env: Env, profileFn: () => number) {
        this._env = env;
        this._deferLogsToTick = env === 'arena';
        this._profileFn = profileFn;

        this._stdout = new Stdio(this.log.bind(this));
        this._stderr = new Stdio(this.log.bind(this));

        this._interop = new Interop(profileFn);

        this.setImports('__object', {
            hasProperty: (obj: Record<string | number | symbol, unknown>, key: string) => key in obj,
            getTypeOfProperty: (obj: Record<string | number | symbol, unknown>, key: string) => JSTYPE_TO_ENUM[typeof obj[key]],
            getKeys: (obj: Record<string | number | symbol, unknown>) => (obj ? Object.keys(obj) : null) ?? EMPTY_ARR,
            getProperty: (obj: Record<string | number | symbol, unknown>, key: string | number | symbol) => obj[key],
            setProperty: (obj: Record<string | number | symbol, unknown>, key: string | number | symbol, value: unknown) => obj[key] = value,
            deleteProperty: (obj: Record<string | number | symbol, unknown>, key: string) => delete obj[key],
            create: (proto: object) => Object.create(proto),
        });

        this._bindings = getBindings(env, this.log.bind(this), this._interop);
        if (this._bindings) {
            for (const moduleName in this._bindings.imports) {
                this.setImports(moduleName, this._bindings.imports[moduleName]);
            }
        }

        this._systemImport = {
            ["get-mono-time"]: this.sys_get_mono_time.bind(this),
            ["get-wall-time"]: this.sys_get_wall_time.bind(this),
            ["write-stderr"]: this.sys_write_stderr.bind(this),
            ["write-stdout"]: this.sys_write_stdout.bind(this),
            ["get-random-bytes"]: this.sys_get_random_bytes.bind(this),
            ["get-env-args"]: this.sys_get_env_args.bind(this),
        };
    }

    // (import "screeps:screepsdotnet/system-bindings" "get-mono-time" (func (param i32)))
    private sys_get_mono_time(time_ptr: number /* int64_t* */): void {
        const t = Math.max(0, this._profileFn());
        this._monoTime += (t - this._monoTickTime);
        this._monoTickTime = t;
        this._memory!.flush();
        this._memory!.writeU64(time_ptr, BigInt((this._monoTime * 1000)|0));
    }

    // (import "screeps:screepsdotnet/system-bindings" "get-wall-time" (func (param i32 i32)))
    private sys_get_wall_time(seconds_ptr: number /* uint64_t* */, nanoseconds_ptr: number /* uint32_t* */): void {
        const ms = new Date().getTime();
        this._memory!.flush();
        this._memory!.writeU64(seconds_ptr, BigInt((ms / 1000)|0));
        this._memory!.writeU32(nanoseconds_ptr, ((ms * 1000000) % 1000000)|0);
    }

    // (import "screeps:screepsdotnet/system-bindings" "write-stderr" (func (param i32 i32)))
    private sys_write_stderr(buf: number, buf_len: number): void {
        this._memory!.flush();
        this._stderr.write(this._memory!, buf, buf_len);
    }

    // (import "screeps:screepsdotnet/system-bindings" "write-stdout" (func (param i32 i32)))
    private sys_write_stdout(buf: number, buf_len: number): void {
        this._memory!.flush();
        this._stdout.write(this._memory!, buf, buf_len);
    }

    // (import "screeps:screepsdotnet/system-bindings" "get-random-bytes" (func (param i32 i32)))
    private sys_get_random_bytes(buf: number, buf_len: number): void {
        this._memory!.flush();
        try {
            this._memory!.enterConstrainedRange(buf, buf_len, MemoryArea.Heap);
            let ptr = buf;
            let remaining = buf_len;
            while (remaining >= 4) {
                this._memory!.writeU32(ptr, (Math.random() * 0xffffffff)|0);
                ptr += 4;
                remaining -= 4;
            }
            while (remaining >= 2) {
                this._memory!.writeU16(ptr, (Math.random() * 0xffff)|0);
                ptr += 2;
                remaining -= 2;
            }
            while (remaining >= 1) {
                this._memory!.writeU8(ptr, (Math.random() * 0xff)|0);
                ptr += 1;
                remaining -= 1;
            }
        } finally {
            this._memory!.exitConstrainedRange();
        }
    }

    // (import "screeps:screepsdotnet/system-bindings" "get-env-args" (func (param i32)))
    private sys_get_env_args(outListPtr: number): void {
        this._memory!.flush();
        try {
            this._memory!.enterConstrainedRange(outListPtr, 8, MemoryArea.Stack);
            const tuples = Object.entries(this._envArgs);
            if (tuples.length === 0) {
                this._memory!.writeU32(outListPtr, 0);
                this._memory!.writeU32(outListPtr + 4, 0);
                return;
            }
            const strings: [ptr: number, sz: number][] = [];
            for (const [key, value] of tuples) {
                // Allocate key
                if (key.length > 0) {
                    const bytes = utf8Encoder.encode(key);
                    const ptr = this._wasmInstance!.exports.malloc(bytes.length);
                    this._memory!.flush();
                    try {
                        this._memory!.enterConstrainedRange(ptr, bytes.length, MemoryArea.Heap);
                        this._memory!.writeBytes(ptr, bytes);
                    } finally {
                        this._memory!.exitConstrainedRange();
                    }
                    strings.push([ptr, bytes.length]);
                } else {
                    strings.push([0, 0]);
                }
                
                // Allocate value
                if (value.length > 0) {
                    const bytes = utf8Encoder.encode(value);
                    const ptr = this._wasmInstance!.exports.malloc(bytes.length);
                    this._memory!.flush();
                    try {
                        this._memory!.enterConstrainedRange(ptr, bytes.length, MemoryArea.Heap);
                        this._memory!.writeBytes(ptr, bytes);
                    } finally {
                        this._memory!.exitConstrainedRange();
                    }
                    strings.push([ptr, bytes.length]);
                } else {
                    strings.push([0, 0]);
                }
            }
            const listPtr = this._wasmInstance!.exports.malloc(tuples.length * 16);
            try {
                this._memory!.enterConstrainedRange(listPtr, tuples.length * 16, MemoryArea.Heap);
                let listHead = listPtr;
                for (const [strPtr, strSz] of strings) {
                    this._memory!.writeU32(listHead, strPtr);
                    this._memory!.writeU32(listHead + 4, strSz);
                    listHead += 8;
                }
            } finally {
                this._memory!.exitConstrainedRange();
            }
            this._memory!.writeU32(outListPtr, listPtr);
            this._memory!.writeU32(outListPtr + 4, tuples.length);
        } finally {
            this._memory!.exitConstrainedRange();
        }
    }

    public setImports(moduleName: string, importTable: ImportTable): void {
        this._interop.setImports(moduleName, importTable);
    }

    public log(text: string): void {
        if (!this._deferLogsToTick || this._inTick) {
            this.dispatchLog(text);
            return;
        }
        this._pendingLogs.push(text);
    }

    private dispatchLog(text: string): void {
        console.log(`DOTNET: ${text}`);
    }

    public compile(wasmBytes: Uint8Array<ArrayBuffer>): void {
        if (this._compiled) { return; }

        // Compile wasm module
        if (this._wasmModule) {
            this.log(`Reusing wasm module from previous attempt...`);
        } else {
            const t0 = this._profileFn();
            this._wasmModule = new WebAssembly.Module(wasmBytes);
            const t1 = this._profileFn();
            this.log(`Compiled wasm module in ${t1 - t0} ms`);
        }

        // Instantiate wasm module
        if (this._wasmInstance) {
            this.log(`Reusing wasm instance from previous attempt...`);
        } else {
            const t0 = this._profileFn();
            this._wasmInstance = new WebAssembly.Instance(this._wasmModule, this.getWasmImports()) as ScreepsDotNetWasmInstance;
            const t1 = this._profileFn();
            this.log(`Instantiated wasm module in ${t1 - t0} ms`);
        }

        // Wire things up
        this._memory = new WasmMemoryManager(this._wasmInstance.exports);
        this._interop.memory = this._memory;
        this._compiled = true;
    }

    public start(customInitExportNames?: ReadonlyArray<string>): void {
        if (!this._wasmInstance || !this._compiled || this._started || !this._memory) { return; }

        // Run WASM entrypoint
        try {
            const t0 = this._profileFn();
            this._wasmInstance.exports._initialize();
            const t1 = this._profileFn();
            this.log(`Started in ${t1 - t0} ms`);
        } catch (err) {
            if (err instanceof Error) {
                this.log(err.stack ?? `${err}`);
            } else {
                this.log(`${err}`);
            }
        }

        // Run bindings init
        this._bindings?.init(this._wasmInstance.exports, this._memory);

        // Run usercode init
        {
            const t0 = this._profileFn();
            if (customInitExportNames) {
                for (const exportName of customInitExportNames) {
                    (this._wasmInstance.exports as unknown as Record<string, () => void>)[exportName]();
                }
            }
            this._wasmInstance.exports['screeps:screepsdotnet/botapi#init']();
            const t1 = this._profileFn();
            if (this._profilingEnabled) {
                this.log(`Init in ${(((t1 - t0) * 100)|0)/100} ms (${this._interop.buildProfilerString()})`);
            }
        }
        this._started = true;
    }

    public loop(): void {
        if (!this._wasmInstance || !this._started) { return; }

        // Reset local monotonic clock
        this._monoTickTime = 0;

        // Run bindings loop
        this._interop.loop();
        this._bindings?.loop();

        // Dispatch log messages
        this._inTick = true;
        this.dispatchPendingLogs();

        // Run usercode loop
        {
            const t0 = this._profileFn();
            this._wasmInstance.exports['screeps:screepsdotnet/botapi#loop']();
            const t1 = this._profileFn();
            if (this._profilingEnabled) {
                this.log(`Loop in ${(((t1 - t0) * 100)|0)/100} ms (${this._interop.buildProfilerString()})`);
            }
        }
    }

    private getWasmImports(): WebAssembly.Imports {
        const imports: WebAssembly.Imports = {
            ['screeps:screepsdotnet/js-bindings']: {
                ...this._interop.interopImport,
            },
            ['screeps:screepsdotnet/system-bindings']: {
                ...this._systemImport,
            },
        };
        if (this._env === 'world' || this._env === 'test') {
            imports['screeps:screepsdotnet/world-bindings'] = {
                ...this._bindings?.bindingsImport,
            };
        } else if (this._env === 'arena') {
            imports['screeps:screepsdotnet/arena-bindings'] = {
                ...this._bindings?.bindingsImport,
            };
        }
        return imports;
    }

    private dispatchPendingLogs(): void {
        for (let i = 0; i < this._pendingLogs.length; ++i) {
            this.dispatchLog(this._pendingLogs[i]);
        }
        this._pendingLogs.length = 0;
    }
}
