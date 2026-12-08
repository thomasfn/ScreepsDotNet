/// <reference path="../../node_modules/@types/screeps/index.d.ts" />

import { ScreepsDotNetExports } from '../common.js';
import type { Importable } from '../interop.js';
import { MemoryArea, WasmMemoryManager } from '../memory.js';
import BaseBindings from './base.js';

declare const global: typeof globalThis;

const CPU_HALT_WHEN_NO_CHECKIN_FOR = 2;

type GamePrototype = {};

type GameConstructor = { readonly prototype: GamePrototype };

type ResourceConstantEx = ResourceConstant | "season" | "score" | "T" | "token" | "cpuUnlock" | "pixel" | "accessKey";

const RESOURCE_LIST: readonly ResourceConstantEx[] = [
    "energy", "power",
    "H", "O", "U", "L", "K", "Z", "X", "G",
    "silicon", "metal", "biomass", "mist",
    "OH", "ZK", "UL", "UH", "UO", "KH", "KO", "LH", "LO", "ZH", "ZO", "GH", "GO",
    "UH2O", "UHO2", "KH2O", "KHO2", "LH2O", "LHO2", "ZH2O", "ZHO2", "GH2O", "GHO2",
    "XUH2O", "XUHO2", "XKH2O", "XKHO2", "XLH2O", "XLHO2", "XZH2O", "XZHO2", "XGH2O", "XGHO2",
    "ops",
    "utrium_bar", "lemergium_bar", "zynthium_bar", "keanium_bar", "ghodium_melt", "oxidant", "reductant", "purifier", "battery",
    "composite", "crystal", "liquid",
    "wire", "switch", "transistor", "microchip", "circuit", "device",
    "cell", "phlegm", "tissue", "muscle", "organoid", "organism",
    "alloy", "tube", "fixtures", "frame", "hydraulics", "machine",
    "condensate", "concentrate", "extract", "spirit", "emanation", "essence",
    "season", "score", "T",
    "token", "cpuUnlock", "pixel", "accessKey",
]; // 89 total

const RESOURCE_TO_ENUM_MAP: Record<ResourceConstantEx, number> = {} as Record<ResourceConstantEx, number>;
{
    let i = 0;
    for (const resourceName of RESOURCE_LIST) {
        RESOURCE_TO_ENUM_MAP[resourceName] = i++;
    }
}

const BODYPART_LIST: readonly BodyPartConstant[] = [
    'move',
    'work',
    'carry',
    'attack',
    'ranged_attack',
    'tough',
    'heal',
    'claim',
]; // 8 total

const BODYPART_TO_ENUM_MAP: Record<BodyPartConstant, number> = {} as Record<BodyPartConstant, number>;
{
    let i = 0;
    for (const bodyPart of BODYPART_LIST) {
        BODYPART_TO_ENUM_MAP[bodyPart] = i++;
    }
}

const TEMP_ROOM_COORD_A: [number, number] = [0, 0];

const TEMP_ROOM_COORD_B: [number, number] = [0, 0];

export default class WorldBindings extends BaseBindings {
    private _lastCheckIn: number = 0;

    private _memoryCache?: Memory;

    private _invoke_room_callback: ScreepsDotNetExports['screeps:screepsdotnet/botapi#invoke-room-callback'] | undefined;
    private _invoke_cost_callback: ScreepsDotNetExports['screeps:screepsdotnet/botapi#invoke-cost-callback'] | undefined;
    private _invoke_route_callback: ScreepsDotNetExports['screeps:screepsdotnet/botapi#invoke-route-callback'] | undefined;

    public init(exports: ScreepsDotNetExports, memoryManager: WasmMemoryManager): void {
        super.init(exports, memoryManager);
        this._invoke_room_callback = exports['screeps:screepsdotnet/botapi#invoke-room-callback'];
        this._invoke_cost_callback = exports['screeps:screepsdotnet/botapi#invoke-cost-callback'];
        this._invoke_route_callback = exports['screeps:screepsdotnet/botapi#invoke-route-callback'];
        this._memoryCache = Memory;
        this._memoryCache = (RawMemory as unknown as { _parsed: Memory })._parsed;
        this._lastCheckIn = Game.time;
    }

    public loop(): void {
        super.loop();

        // Memhack
        const _global = global as unknown as { Memory?: Memory };
        delete _global.Memory;
        _global.Memory = this._memoryCache;
        (RawMemory as unknown as { _parsed: Memory })._parsed = this._memoryCache!;

        // Checkin
        const ticksSinceLestCheckIn = Game.time - this._lastCheckIn;
        if (ticksSinceLestCheckIn >= CPU_HALT_WHEN_NO_CHECKIN_FOR + 1) {
            Game.cpu.halt && Game.cpu.halt();
        } else if (ticksSinceLestCheckIn >= CPU_HALT_WHEN_NO_CHECKIN_FOR) {
            this.log(`no checkin for ${ticksSinceLestCheckIn} ticks, halting cpu next tick...`);
        }
    }

    protected setupImports(): void {
        super.setupImports();
        this.bindingsImport['renew-object'] = this.impRenewObject.bind(this);
        this.bindingsImport['batch-renew-objects'] = this.impBatchRenewObjects.bind(this);
        this.bindingsImport['fetch-object-room-position'] = this.impFetchObjectRoomPosition.bind(this);
        this.bindingsImport['batch-fetch-object-room-positions'] = this.impBatchFetchObjectRoomPositions.bind(this);
        this.bindingsImport['get-object-by-id'] = this.impGetObjectById.bind(this);
        this.bindingsImport['get-object-id'] = this.impGetObjectId.bind(this);
        const _global = global as unknown as {
            ScoreCollector?: GameConstructor;
            ScoreContainer?: GameConstructor;
            Score?: GameConstructor;
            Reactor?: GameConstructor;
            StructureTerminalNode?: GameConstructor;
        };
        const gameConstructors: Record<string, GameConstructor> = {
            StructureContainer,
            StructureController,
            StructureExtension,
            StructureExtractor,
            StructureFactory,
            StructureInvaderCore,
            StructureKeeperLair,
            StructureLab,
            StructureLink,
            StructureNuker,
            StructureObserver,
            StructurePowerBank,
            StructurePowerSpawn,
            StructurePortal,
            StructureRampart,
            StructureRoad,
            StructureSpawn,
            StructureStorage,
            StructureTerminal,
            StructureTower,
            StructureWall,
            OwnedStructure,
            Structure,
            Source,
            Mineral,
            Deposit,
            Creep,
            PowerCreep,
            Flag,
            Resource,
            ConstructionSite,
            Tombstone,
            Ruin,
            RoomObject,
            Room,
            RoomVisual,
            Nuke,
            ScoreCollector: _global.ScoreCollector ?? function() {},
            ScoreContainer: _global.ScoreContainer ?? function() {},
            Score: _global.Score ?? function() {},
            Reactor: _global.Reactor ?? function() {},
            StructureTerminalNode: _global.StructureTerminalNode ?? function() {},
        }
        this.imports['object'] = {
            getConstructorOf: (x: object) => Object.getPrototypeOf(x).constructor,
            interpretDateTime: (x: Date) => x.getTime() / 1000,
        };
        this.imports['game'] = {
            checkIn: () => this._lastCheckIn = Game.time,
            getGameObj: () => Game,
            getMemoryObj: () => this._memoryCache,
            getConstantsObj: () => global,
            getRawMemoryObj: () => RawMemory,
            getPrototypes: () => gameConstructors,
            createRoomPosition: (encodedInt: number) => {
                const roomPosition = Object.create(RoomPosition.prototype);
                roomPosition.__packedPos = encodedInt;
                return roomPosition;
            },
            createCostMatrix: () => new PathFinder.CostMatrix(),
            createRoomVisual: (roomName) => new RoomVisual(roomName),
            game: {
                getObjectById: (id: Id<_HasId>) => Game.getObjectById(id),
                notify: (message: string, groupInterval?: number) => Game.notify(message, groupInterval),
            },
            interShardMemory: {
                getLocal: () => InterShardMemory.getLocal(),
                setLocal: (value: string) => InterShardMemory.setLocal(value),
                getRemote: (shard: string) => InterShardMemory.getRemote(shard),
            },
            map: {
                describeExits: (roomName: string) => Game.map.describeExits(roomName),
                findExit: (fromRoom: string | Room, toRoom: string | Room, opts?: RouteOptions) => Game.map.findExit(fromRoom, toRoom, opts),
                findRoute: (fromRoom: string | Room, toRoom: string | Room, opts?: RouteOptions) => Game.map.findRoute(fromRoom, toRoom, opts),
                getRoomLinearDistance: (roomName1: string, roomName2: string, continuous?: boolean) => Game.map.getRoomLinearDistance(roomName1, roomName2, continuous),
                getRoomTerrain: (roomName: string) => Game.map.getRoomTerrain(roomName),
                getWorldSize: () => Game.map.getWorldSize(),
                hasTerminalConnection: (roomName1: string, roomName2: string) => (Game.map as { hasTerminalConnection?: (roomName1: string, roomName2: string) => boolean }).hasTerminalConnection?.(roomName1, roomName2) ?? true,
                getRoomStatus: (roomName: string) => Game.map.getRoomStatus(roomName),
                getRouteCallbackObject: () => this.routeCallback.bind(this),
            },
            market: {
                calcTransactionCost: (amount: number, roomName1: string, roomName2: string) => Game.market.calcTransactionCost(amount, roomName1, roomName2),
                cancelOrder: (orderId: string) => Game.market.cancelOrder(orderId),
                changeOrderPrice: (orderId: string, newPrice: number) => Game.market.changeOrderPrice(orderId, newPrice),
                createOrder: (params: {
                    type: ORDER_BUY | ORDER_SELL;
                    resourceType: MarketResourceConstant;
                    price: number;
                    totalAmount: number;
                    roomName?: string;
                }) => Game.market.createOrder(params),
                deal: (orderId: string, amount: number, targetRoomName?: string) => Game.market.deal(orderId, amount, targetRoomName),
                extendOrder: (orderId: string, addAmount: number) => Game.market.extendOrder(orderId, addAmount),
                getAllOrders: (filter?: OrderFilter | ((o: Order) => boolean)) => Game.market.getAllOrders(filter),
                getHistory: (resource?: MarketResourceConstant) => {
                    const result = Game.market.getHistory(resource);
                    return Array.isArray(result) ? result : [];
                },
                getOrderById: (id: string) => Game.market.getOrderById(id),
            },
            cpu: {
                getHeapStatistics: () => Game.cpu.getHeapStatistics && Game.cpu.getHeapStatistics(),
                getUsed: () => Game.cpu.getUsed(),
                halt: () => Game.cpu.halt && Game.cpu.halt(),
                setShardLimits: (limits: CPUShardLimits) => Game.cpu.setShardLimits(limits),
                unlock: () => Game.cpu.unlock(),
                generatePixel: () => Game.cpu.generatePixel(),
            },
            rawMemory: {
                get: () => RawMemory.get(),
                set: (value: string) => RawMemory.set(value),
                setActiveSegments: (ids: number[]) => RawMemory.setActiveSegments(ids),
                setActiveForeignSegment: (username: string | null, id?: number) => RawMemory.setActiveForeignSegment(username, id),
                setDefaultPublicSegment: (id: number | null) => RawMemory.setDefaultPublicSegment(id),
                setPublicSegments: (ids: number[]) => RawMemory.setPublicSegments(ids),
            },
            visual: {
                line: (pos1: RoomPosition, pos2: RoomPosition, style?: MapLineStyle) => Game.map.visual.line(pos1, pos2, style),
                circle: (pos: RoomPosition, style?: MapCircleStyle) => Game.map.visual.circle(pos, style),
                rect: (topLeftPos: RoomPosition, width: number, height: number, style?: MapPolyStyle) => Game.map.visual.rect(topLeftPos, width, height, style),
                poly: (points: RoomPosition[], style?: MapPolyStyle) => Game.map.visual.poly(points, style),
                text: (text: string, pos: RoomPosition, style?: MapTextStyle) => Game.map.visual.text(text, pos, style),
                clear: () => Game.map.visual.clear(),
                getSize: () => Game.map.visual.getSize(),
                export: () => Game.map.visual.export(),
                import: (data: string) => Game.map.visual.import(data),
            },
            powerCreep: {
                create: PowerCreep.create,
            },
        };
        const wrappedPrototypes = this.buildWrappedPrototypes(gameConstructors);
        this.imports['game/prototypes/wrapped'] = {
            ...wrappedPrototypes,
            Spawning: this.buildWrappedPrototype(StructureSpawn.Spawning),
            RoomObject: {
                ...wrappedPrototypes.RoomObject,
                getStoreCapacity: (thisObj: { store: Store<ResourceConstant, boolean> }, resourceType: ResourceConstant) => thisObj.store.getCapacity(resourceType),
                getStoreUsedCapacity: (thisObj: { store: Store<ResourceConstant, boolean> }, resourceType: ResourceConstant) => thisObj.store.getUsedCapacity(resourceType),
                getStoreFreeCapacity: (thisObj: { store: Store<ResourceConstant, boolean> }, resourceType: ResourceConstant) => thisObj.store.getFreeCapacity(resourceType),
                getStoreContainedResources: (thisObj: { store: Store<ResourceConstant, boolean> }) => Object.keys(thisObj.store),
                indexStore: (thisObj: { store: Store<ResourceConstant, boolean> }, resourceType: ResourceConstant) => thisObj.store[resourceType],
            },
            CostMatrix: {
                ...this.buildWrappedPrototype(PathFinder.CostMatrix),
                setRect: (thisObj: CostMatrix, minX: number, minY: number, maxX: number, maxY: number, dataView: DataView) => {
                    let i = 0;
                    for (let y = minY; y <= maxY; ++y) {
                        for (let x = minX; x <= maxX; ++x) {
                            thisObj.set(x, y, dataView.getUint8(i));
                            ++i;
                        }   
                    }
                },
            },
            Room: {
                ...wrappedPrototypes.Room,
                createFlag: (thisObj: Room, x: number, y: number, name?: string, color?: ColorConstant, secondaryColor?: ColorConstant) => {
                    const result = thisObj.createFlag(x, y, name, color, secondaryColor);
                    if (typeof result === 'string') {
                        return { name: result, code: 0 };
                    } else {
                        return { code: result };
                    }
                },
                findFast: (thisObj: Room, type: FindConstant, outRoomObjectArrayPtr: number) =>
                    this.encodeRoomObjectArray(thisObj.find(type) as unknown as Record<string, unknown>[], undefined, outRoomObjectArrayPtr),
                lookAtFast: (thisObj: Room, x: number, y: number, outRoomObjectArrayPtr: number) =>
                    this.encodeRoomObjectArray(thisObj.lookAt(x, y), undefined, outRoomObjectArrayPtr),
                lookAtAreaFast: (thisObj: Room, top: number, left: number, bottom: number, right: number, outRoomObjectArrayPtr: number) =>
                    this.encodeRoomObjectArray(thisObj.lookAtArea(top, left, bottom, right, true), undefined, outRoomObjectArrayPtr),
                lookForAtFast: (thisObj: Room, type: LookConstant, x: number, y: number, outRoomObjectArrayPtr: number) =>
                    this.encodeRoomObjectArray(thisObj.lookForAt(type, x, y) as unknown as Record<string, unknown>[], undefined, outRoomObjectArrayPtr),
                lookForAtAreaFast: (thisObj: Room, type: LookConstant, top: number, left: number, bottom: number, right: number, outRoomObjectArrayPtr: number) =>
                    this.encodeRoomObjectArray(thisObj.lookForAtArea(type, top, left, bottom, right, true), type, outRoomObjectArrayPtr),
            },
            Creep: {
                ...wrappedPrototypes.Creep,
                getEncodedBody: (thisObj: Creep, outPtr: number) => this.encodeCreepBody(thisObj.body, outPtr),
            },
            PathFinder: {
                ...(PathFinder as unknown as Importable),
                search: (origin: RoomPosition,
                    goal:
                        | RoomPosition
                        | { pos: RoomPosition; range: number }
                        | Array<RoomPosition | { pos: RoomPosition; range: number }>,
                    opts?: PathFinderOpts
                ) => PathFinder.search(origin, goal, opts),
                getRoomCallbackObject: () => this.roomCallback.bind(this),
                getCostCallbackObject: () => this.costCallback.bind(this),
            },
            RoomTerrain: {
                get: (thisObj: RoomTerrain, x: number, y: number) => thisObj.get(x, y),
                getRawBuffer: (thisObj: RoomTerrain, dataView: DataView) => {
                    const rawBuffer = (thisObj as RoomTerrain & { getRawBuffer(destination?: Uint8Array): Uint8Array }).getRawBuffer();
                    if (rawBuffer.length !== 2500) { throw new Error(`RoomTerrain.getRawBuffer returned a non-2500-length array (${rawBuffer.length})`); }
                    this._memory!.enterConstrainedRange(dataView.byteOffset, dataView.byteLength, MemoryArea.Heap);
                    try {
                        this._memory!.writeBytes(dataView, rawBuffer);
                    } finally {
                        this._memory!.exitConstrainedRange();
                    }
                },
            },
        };
    }

    private impRenewObject(jsHandle: number): number {
        const oldObject = this._interop.objects.getObjectByHandle(jsHandle);
        if (oldObject == null) { return 1; } // clr tracked object not found (clr object disposed?)
        if (oldObject instanceof Room) {
            const newRoom = Game.rooms[oldObject.name];
            if (newRoom == null) { return 3; } // no longer exists (lost visibilty)
            this._interop.objects.replaceObject(jsHandle, newRoom);
            return 0; // success
        }
        if (oldObject instanceof Flag) {
            const newFlag = Game.flags[oldObject.name];
            if (newFlag == null) { return 3; } // no longer exists (removed or lost visibilty)
            this._interop.objects.replaceObject(jsHandle, newFlag);
            return 0; // success
        }
        const id = (oldObject as { id: string | undefined }).id;
        if (id == null) { return 2; } // unrenewable (not a room object, e.g. unrelated js object)
        const newRoomObject = Game.getObjectById(id);
        if (newRoomObject == null) { return 3; } // no longer exists (destroyed or lost visibilty)
        this._interop.objects.replaceObject(jsHandle, newRoomObject);
        return 0;
    }

    private impBatchRenewObjects(jsHandleListPtr: number, count: number): number {
        this._memory!.flush();
        try {
            this._memory!.enterConstrainedRange(jsHandleListPtr, count * 4, MemoryArea.Heap);
            let numSuccess = 0;
            for (let i = 0; i < count; ++i) {
                if (this.impRenewObject(this._memory!.readI32(jsHandleListPtr)) === 0) {
                    ++numSuccess;
                } else {
                    this._memory!.writeI32(jsHandleListPtr, -1);
                }
                jsHandleListPtr += 4;
            }
            return numSuccess;
        } finally {
            this._memory!.exitConstrainedRange();
        }
    }

    private impFetchObjectRoomPosition(jsHandle: number): number {
        const roomObject = this._interop.objects.getObjectByHandle(jsHandle);
        const pos = (roomObject as { pos: RoomPosition | undefined }).pos;
        if (pos == null) { return 0; }
        return (pos as unknown as { __packedPos: number }).__packedPos;
    }

    private impBatchFetchObjectRoomPositions(jsHandleListPtr: number, count: number, outRoomPosListPtr: number): void {
        this._memory!.flush();
        for (let i = 0; i < count; ++i) {
            this._memory!.writeI32(outRoomPosListPtr, this.impFetchObjectRoomPosition(this._memory!.readI32(jsHandleListPtr)));
            jsHandleListPtr += 4;
            outRoomPosListPtr += 4;
        }
    }

    private impGetObjectById(objectIdPtr: number): number {
        this._memory!.flush();
        let id = '';
        for (let i = 0; i < 24; ++i) {
            const code = this._memory!.readU8(objectIdPtr + i);
            if (code === 0) { break; }
            id += String.fromCharCode(code);
        }
        const obj = Game.getObjectById(id);
        if (obj == null) {
            //this.log(`js_get_object_by_id: failed to retrieve '${id}'`);
            return -1;
        }
        return this._interop.objects.getOrAssignObjectHandle(obj);
    }

    private impGetObjectId(jsHandle: number, outRawObjectIdPtr: number): number {
        const obj = this._interop.objects.getObjectByHandle(jsHandle);
        if (obj == null) { return 0; }
        const id = (obj as { id: unknown }).id;
        if (typeof id !== 'string') { return 0; }
        this._memory!.flush();
        try {
            this._memory!.enterConstrainedRange(outRawObjectIdPtr, 24, MemoryArea.Stack);
            this.copyRawObjectId(id, outRawObjectIdPtr);
            return id.length;
        } finally {
            this._memory!.exitConstrainedRange();
        }
    }
    
    private copyRawObjectId(id: string, outPtr: number): void {
        if (id) {
            if (id.length > 24) { this.log(`copyRawObjectId: unexpected id length of ${id.length} ('${id}'), only 24 characters were copied`); }
            const l = Math.min(24, id.length);
            for (let j = 0; j < l; ++j) {
                this._memory!.writeU8(outPtr + j, id.charCodeAt(j));
            }
            for (let j = l; j < 24; ++j) {
                this._memory!.writeU8(outPtr + j, 0);
            }
        } else {
            for (let j = 0; j < 6; ++j) {
                this._memory!.writeI32(outPtr + j * 4, 0);
            }
        }
    }

    private encodeRoomObjectArray(arr: readonly Record<string, unknown>[], key: string | undefined, outRoomObjectArrayPtr: number): number {
        const objList: RoomObject[] = [];
        for (let obj of arr) {
            if (key) {
                obj = obj[key] as Record<string, unknown>;
            }
            if (!(obj instanceof RoomObject) && obj.type) {
                obj = obj[obj.type as string] as Record<string, unknown>;
            }
            if (!(obj instanceof RoomObject)) { continue; }
            objList.push(obj);
        }
        if (objList.length === 0) { return 0; }
        let ptr = this._memory!.allocateTransient(objList.length * 8, 4);
        try {
            this._memory!.enterConstrainedRange(outRoomObjectArrayPtr, 4, MemoryArea.Stack);
            this._memory!.writeI32(outRoomObjectArrayPtr, ptr);
        } finally {
            this._memory!.exitConstrainedRange();
        }
        try {
            this._memory!.enterConstrainedRange(ptr, objList.length * 8, MemoryArea.TransientPage);
            for (const obj of objList) {
                this._memory!.writeI32(ptr, Object.getPrototypeOf(obj).constructor.__dotnet_typeId || 0);
                ptr += 4;
                this._memory!.writeI32(ptr, this._interop.objects.getOrAssignObjectHandle(obj));
                ptr += 4;
            }
            return objList.length;
        } finally {
            this._memory!.exitConstrainedRange();
        }
    }

    private encodeCreepBody(body: readonly BodyPartDefinition[], outPtr: number): number {
        try {
            this._memory!.enterConstrainedRange(outPtr, 50 * 4, MemoryArea.Stack);
            for (let i = 0; i < Math.min(body.length, 50); ++i) {
                const { type, hits, boost } = body[i];
                // Encode each body part to a 32 bit int as 4 bytes
                // unused: b3
                // type: 0-8 (4 bits 0-15) b2
                // hits: 0-100 (7 bits 0-127) b1
                // boost: null or 0-85 (7 bits 0-127, 127 means null) b0
                let encodedBodyPart = 0;
                encodedBodyPart |= (BODYPART_TO_ENUM_MAP[type] << 16);
                encodedBodyPart |= (hits << 8);
                encodedBodyPart |= (boost == null ? 127 : RESOURCE_TO_ENUM_MAP[boost as ResourceConstantEx]);
                this._memory!.writeI32(outPtr, encodedBodyPart);
                outPtr += 4;
            }
            return body.length;
        } finally {
            this._memory!.exitConstrainedRange();
        }
    }

    private buildWrappedPrototypes(prototypes: Record<string, GameConstructor>): Record<string, GamePrototype> {
        const wrappedPrototypes: Record<string, GamePrototype> = {};
        for (const prototypeName in prototypes) {
            wrappedPrototypes[prototypeName] = this.buildWrappedPrototype(prototypes[prototypeName]);
        }
        return wrappedPrototypes;
    }
    
    private buildWrappedPrototype(constructor: GameConstructor): GamePrototype {
        /** @type {Record<string, Function>} */
        const wrappedPrototype: Record<string, (thisObj: object, ...args: unknown[]) => unknown> = {};
        const prototype = constructor.prototype;
        const keys = Object.getOwnPropertyNames(prototype);
        for (const key of keys) {
            if (key === 'constructor') { continue; }
            const value = Object.getOwnPropertyDescriptor(prototype, key)?.value;
            if (typeof value !== 'function') { continue; }
            type WrappedMethod = (thisObj: object, ...args: unknown[]) => unknown;
            wrappedPrototype[key] = new Function(
                "thisObj",
                "...args",
                `return thisObj[${JSON.stringify(key)}](...args);`,
            ) as WrappedMethod;
        }
        return wrappedPrototype;
    }

    private parseRoomName(roomName: string, outCoord?: [number, number]): [number, number] {
        let xx = parseInt(roomName.substr(1), 10);
        let verticalPos = 2;
        if (xx >= 100) {
            verticalPos = 4;
        } else if (xx >= 10) {
            verticalPos = 3;
        }
        let yy = parseInt(roomName.substr(verticalPos + 1), 10);
        let horizontalDir = roomName.charAt(0);
        let verticalDir = roomName.charAt(verticalPos);
        if (horizontalDir === 'W' || horizontalDir === 'w') {
            xx = -xx - 1;
        }
        if (verticalDir === 'N' || verticalDir === 'n') {
            yy = -yy - 1;
        }
        if (outCoord) {
            outCoord[0] = xx;
            outCoord[1] = yy;
        } else {
            outCoord = [xx, yy];
        }
        return outCoord;
    }

    private roomCallback(roomName: string): CostMatrix | false | undefined {
        const roomCoord = this.parseRoomName(roomName, TEMP_ROOM_COORD_A);
        const result = this._invoke_room_callback!(roomCoord[0], roomCoord[1]);
        if (result < 0) { return false; }
        if (result === 0) { return undefined; }
        return this._interop.objects.getObjectByHandle(result) as CostMatrix;
    }

    private costCallback(roomName: string, costMatrix: CostMatrix): CostMatrix | undefined {
        const roomCoord = this.parseRoomName(roomName, TEMP_ROOM_COORD_A);
        const result = this._invoke_cost_callback!(roomCoord[0], roomCoord[1], this._interop.objects.getOrAssignObjectHandle(costMatrix));
        if (result === 0) { return undefined; }
        return this._interop.objects.getObjectByHandle(result) as CostMatrix;
    }

    private routeCallback(roomName: string, fromRoomName: string): number {
        const roomCoord = this.parseRoomName(roomName, TEMP_ROOM_COORD_A);
        const fromRoomCoord = this.parseRoomName(fromRoomName, TEMP_ROOM_COORD_B);
        return this._invoke_route_callback!(roomCoord[0], roomCoord[1], fromRoomCoord[0], fromRoomCoord[1]);
    }

    public accountClrTrackedObjects(): void {
        const counts: Record<string, number> = {};
        let totalCount = 0;
        this._interop.objects.visitTrackedObjects(x => {
            let name: string;
            if (x instanceof Creep) {
                name = 'Creep';
            } else if (x instanceof Structure) {
                name = 'Structure';
            } else if (x instanceof RoomObject) {
                name = 'RoomObject';
            } else if (x instanceof Room) {
                name = 'Room';
            } else if (x instanceof RoomPosition) {
                name = 'RoomPosition';
            } else if (x instanceof ((global as unknown as { Store: Function }).Store)) {
                name = 'Store';
            } else if (x instanceof StructureSpawn.Spawning) {
                name = 'StructureSpawn.Spawning';
            } else if (x == global) {
                name = 'global';
            } else if (x == Game) {
                name = 'Game';
            } else if (x == Game.creeps) {
                name = 'Game.creeps';
            } else if (x == Game.structures) {
                name = 'Game.structures';
            } else if (x == Game.spawns) {
                name = 'Game.spawns';
            } else if (x == Game.rooms) {
                name = 'Game.rooms';
            } else if (x == Game.cpu) {
                name = 'Game.cpu';
            } else if (x == Game.map) {
                name = 'Game.map';
            } else if (Array.isArray(x)) {
                name = 'Array';
            } else {
                if (typeof x === 'object' && x != null) {
                    const keys = Object.keys(x);
                    name = `unknown(${keys.join(',')})`;
                } else {
                    name = 'unknown';
                }
            }
            counts[name] = (counts[name] ?? 0) + 1;
            ++totalCount;
        });
        const lines: string[] = [
            `total: ${totalCount}`,
        ];
        for (const name in counts) {
            lines.push(`${name}: ${counts[name]}`);
        }
        this.log(lines.join('<br />'));
    }
}
