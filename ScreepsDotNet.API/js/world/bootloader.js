var bootloader = (function (exports) {
  'use strict';

  function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
    return n;
  }
  function _assertThisInitialized(e) {
    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e;
  }
  function _classCallCheck(a, o) {
    if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties(e, r) {
    for (var t = 0; t < r.length; t++) {
      var o = r[t];
      o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o);
    }
  }
  function _createClass(e, r, t) {
    return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
      writable: !1
    }), e;
  }
  function _createForOfIteratorHelper(r, t) {
    var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (!e) {
      if (Array.isArray(r) || (e = _unsupportedIterableToArray(r)) || t && r && "number" == typeof r.length) {
        e && (r = e);
        var n = 0,
          F = function () {};
        return {
          s: F,
          n: function () {
            return n >= r.length ? {
              done: !0
            } : {
              done: !1,
              value: r[n++]
            };
          },
          e: function (r) {
            throw r;
          },
          f: F
        };
      }
      throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    var o,
      a = !0,
      i = !1;
    return {
      s: function () {
        e = e.call(r);
      },
      n: function () {
        var r = e.next();
        return a = r.done, r;
      },
      e: function (r) {
        i = !0, o = r;
      },
      f: function () {
        try {
          if (!a) {
            var r = e.return;
            if (null != r && (r = r.call(e), Object(r) !== r)) throw TypeError("iterator result is not an object");
          }
        } finally {
          if (i) throw o;
        }
      }
    };
  }
  function _createSuper(t) {
    var r = _isNativeReflectConstruct();
    return function () {
      var e,
        o = _getPrototypeOf(t);
      if (r) {
        var s = _getPrototypeOf(this).constructor;
        e = Reflect.construct(o, arguments, s);
      } else e = o.apply(this, arguments);
      return _possibleConstructorReturn(this, e);
    };
  }
  function _defineProperty(e, r, t) {
    return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
      value: t,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }) : e[r] = t, e;
  }
  function _get() {
    return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, r) {
      var p = _superPropBase(e, t);
      if (p) {
        var n = Object.getOwnPropertyDescriptor(p, t);
        return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value;
      }
    }, _get.apply(null, arguments);
  }
  function _getPrototypeOf(t) {
    return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) {
      return t.__proto__ || Object.getPrototypeOf(t);
    }, _getPrototypeOf(t);
  }
  function _inherits(t, e) {
    if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
    t.prototype = Object.create(e && e.prototype, {
      constructor: {
        value: t,
        writable: !0,
        configurable: !0
      }
    }), Object.defineProperty(t, "prototype", {
      writable: !1
    }), e && _setPrototypeOf(t, e);
  }
  function _isNativeReflectConstruct() {
    try {
      var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
    } catch (t) {}
    return (_isNativeReflectConstruct = function () {
      return !!t;
    })();
  }
  function _iterableToArrayLimit(r, l) {
    var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r;
    if (null != t) {
      var e,
        n,
        i,
        a,
        o = [],
        u = !0,
        f = !1;
      try {
        if (i = (t = t.call(r)).next, 0 === l) {
          if (Object(t) !== t) return;
          u = !1;
        } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0);
      } catch (r) {
        f = !0, n = r;
      } finally {
        try {
          if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return;
        } finally {
          if (f) throw n;
        }
      }
      return o;
    }
  }
  function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function ownKeys(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var o = Object.getOwnPropertySymbols(e);
      r && (o = o.filter(function (r) {
        return Object.getOwnPropertyDescriptor(e, r).enumerable;
      })), t.push.apply(t, o);
    }
    return t;
  }
  function _objectSpread2(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t = null != arguments[r] ? arguments[r] : {};
      r % 2 ? ownKeys(Object(t), !0).forEach(function (r) {
        _defineProperty(e, r, t[r]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
        Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
      });
    }
    return e;
  }
  function _possibleConstructorReturn(t, e) {
    if (e && ("object" == typeof e || "function" == typeof e)) return e;
    if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized(t);
  }
  function _setPrototypeOf(t, e) {
    return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) {
      return t.__proto__ = e, t;
    }, _setPrototypeOf(t, e);
  }
  function _slicedToArray(r, e) {
    return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
  }
  function _superPropBase(t, o) {
    for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t)););
    return t;
  }
  function _toPrimitive(t, e) {
    if ("object" != typeof t && "function" != typeof t || !t) return t;
    for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;
    throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
  }
  function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == typeof i ? i : i + "";
  }
  function _typeof(o) {
    "@babel/helpers - typeof";

    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
      return typeof o;
    } : function (o) {
      return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
  }
  function _unsupportedIterableToArray(r, a) {
    if (r) {
      if ("string" == typeof r) return _arrayLikeToArray(r, a);
      var t = {}.toString.call(r).slice(8, -1);
      return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
    }
  }

  (function (r) {
    function x() {}
    function y() {}
    var z = String.fromCharCode,
      v = {}.toString,
      A = v.call(r.SharedArrayBuffer),
      B = v(),
      q = r.Uint8Array,
      t = q || Array,
      w = q ? ArrayBuffer : t,
      C = w.isView || function (g) {
        return g && "length" in g;
      },
      D = v.call(w.prototype);
    w = y.prototype;
    var E = r.TextEncoder,
      a = new (q ? Uint16Array : t)(32);
    x.prototype.decode = function (g) {
      if (!C(g)) {
        var l = v.call(g);
        if (l !== D && l !== A && l !== B) throw TypeError("Failed to execute 'decode' on 'TextDecoder': The provided value is not of type '(ArrayBuffer or ArrayBufferView)'");
        g = q ? new t(g) : g || [];
      }
      for (var f = l = "", b = 0, c = g.length | 0, u = c - 32 | 0, e, d, h = 0, p = 0, m, k = 0, n = -1; b < c;) {
        for (e = b <= u ? 32 : c - b | 0; k < e; b = b + 1 | 0, k = k + 1 | 0) {
          d = g[b] & 255;
          switch (d >> 4) {
            case 15:
              m = g[b = b + 1 | 0] & 255;
              if (2 !== m >> 6 || 247 < d) {
                b = b - 1 | 0;
                break;
              }
              h = (d & 7) << 6 | m & 63;
              p = 5;
              d = 256;
            case 14:
              m = g[b = b + 1 | 0] & 255, h <<= 6, h |= (d & 15) << 6 | m & 63, p = 2 === m >> 6 ? p + 4 | 0 : 24, d = d + 256 & 768;
            case 13:
            case 12:
              m = g[b = b + 1 | 0] & 255, h <<= 6, h |= (d & 31) << 6 | m & 63, p = p + 7 | 0, b < c && 2 === m >> 6 && h >> p && 1114112 > h ? (d = h, h = h - 65536 | 0, 0 <= h && (n = (h >> 10) + 55296 | 0, d = (h & 1023) + 56320 | 0, 31 > k ? (a[k] = n, k = k + 1 | 0, n = -1) : (m = n, n = d, d = m))) : (d >>= 8, b = b - d - 1 | 0, d = 65533), h = p = 0, e = b <= u ? 32 : c - b | 0;
            default:
              a[k] = d;
              continue;
            case 11:
            case 10:
            case 9:
            case 8:
          }
          a[k] = 65533;
        }
        f += z(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7], a[8], a[9], a[10], a[11], a[12], a[13], a[14], a[15], a[16], a[17], a[18], a[19], a[20], a[21], a[22], a[23], a[24], a[25], a[26], a[27], a[28], a[29], a[30], a[31]);
        32 > k && (f = f.slice(0, k - 32 | 0));
        if (b < c) {
          if (a[0] = n, k = ~n >>> 31, n = -1, f.length < l.length) continue;
        } else -1 !== n && (f += z(n));
        l += f;
        f = "";
      }
      return l;
    };
    w.encode = function (g) {
      g = void 0 === g ? "" : "" + g;
      var l = g.length | 0,
        f = new t((l << 1) + 8 | 0),
        b,
        c = 0,
        u = !q;
      for (b = 0; b < l; b = b + 1 | 0, c = c + 1 | 0) {
        var e = g.charCodeAt(b) | 0;
        if (127 >= e) f[c] = e;else {
          if (2047 >= e) f[c] = 192 | e >> 6;else {
            a: {
              if (55296 <= e) if (56319 >= e) {
                var d = g.charCodeAt(b = b + 1 | 0) | 0;
                if (56320 <= d && 57343 >= d) {
                  e = (e << 10) + d - 56613888 | 0;
                  if (65535 < e) {
                    f[c] = 240 | e >> 18;
                    f[c = c + 1 | 0] = 128 | e >> 12 & 63;
                    f[c = c + 1 | 0] = 128 | e >> 6 & 63;
                    f[c = c + 1 | 0] = 128 | e & 63;
                    continue;
                  }
                  break a;
                }
                e = 65533;
              } else 57343 >= e && (e = 65533);
              !u && b << 1 < c && b << 1 < (c - 7 | 0) && (u = !0, d = new t(3 * l), d.set(f), f = d);
            }
            f[c] = 224 | e >> 12;
            f[c = c + 1 | 0] = 128 | e >> 6 & 63;
          }
          f[c = c + 1 | 0] = 128 | e & 63;
        }
      }
      return q ? f.subarray(0, c) : f.slice(0, c);
    };
    E || (r.TextDecoder = x, r.TextEncoder = y);
  })("" + void 0 == (typeof global === "undefined" ? "undefined" : _typeof(global)) ? "" + void 0 == (typeof self === "undefined" ? "undefined" : _typeof(self)) ? global : self : global); //AnonyCo

  var lookup = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 62, 0, 62, 0, 63, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 0, 0, 0, 0, 63, 0, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51]);
  function base64Decode(source, target) {
    var sourceLength = source.length;
    var paddingLength = source[sourceLength - 2] === '=' ? 2 : source[sourceLength - 1] === '=' ? 1 : 0;
    var baseLength = sourceLength - paddingLength & 0xfffffffc;
    var tmp;
    var i = 0;
    var byteIndex = 0;
    for (; i < baseLength; i += 4) {
      tmp = lookup[source.charCodeAt(i)] << 18 | lookup[source.charCodeAt(i + 1)] << 12 | lookup[source.charCodeAt(i + 2)] << 6 | lookup[source.charCodeAt(i + 3)];
      target[byteIndex++] = tmp >> 16 & 0xFF;
      target[byteIndex++] = tmp >> 8 & 0xFF;
      target[byteIndex++] = tmp & 0xFF;
    }
    if (paddingLength === 1) {
      tmp = lookup[source.charCodeAt(i)] << 10 | lookup[source.charCodeAt(i + 1)] << 4 | lookup[source.charCodeAt(i + 2)] >> 2;
      target[byteIndex++] = tmp >> 8 & 0xFF;
      target[byteIndex++] = tmp & 0xFF;
    }
    if (paddingLength === 2) {
      tmp = lookup[source.charCodeAt(i)] << 2 | lookup[source.charCodeAt(i + 1)] >> 4;
      target[byteIndex++] = tmp & 0xFF;
    }
  }

  /**
    Base32768 is a binary-to-text encoding optimised for UTF-16-encoded text.
    (e.g. Windows, Java, JavaScript)
  */

  // Z is a number, usually a uint15 but sometimes a uint7

  var BITS_PER_CHAR = 15; // Base32768 is a 15-bit encoding
  var BITS_PER_BYTE = 8;
  var pairStrings = ['ҠҿԀԟڀڿݠޟ߀ߟကဟႠႿᄀᅟᆀᆟᇠሿበቿዠዿጠጿᎠᏟᐠᙟᚠᛟកសᠠᡟᣀᣟᦀᦟ᧠᧿ᨠᨿᯀᯟᰀᰟᴀᴟ⇠⇿⋀⋟⍀⏟␀␟─❟➀➿⠀⥿⦠⦿⨠⩟⪀⪿⫠⭟ⰀⰟⲀⳟⴀⴟⵀⵟ⺠⻟㇀㇟㐀䶟䷀龿ꀀꑿ꒠꒿ꔀꗿꙀꙟꚠꛟ꜀ꝟꞀꞟꡀꡟ', 'ƀƟɀʟ'];
  var lookupD = {};
  pairStrings.forEach(function (pairString, r) {
    // Decompression
    var encodeRepertoire = [];
    pairString.match(/(?:[\0-\t\x0B\f\x0E-\u2027\u202A-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])(?:[\0-\t\x0B\f\x0E-\u2027\u202A-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g).forEach(function (pair) {
      var first = pair.codePointAt(0);
      var last = pair.codePointAt(1);
      for (var codePoint = first; codePoint <= last; codePoint++) {
        encodeRepertoire.push(String.fromCodePoint(codePoint));
      }
    });
    var numZBits = BITS_PER_CHAR - BITS_PER_BYTE * r; // 0 -> 15, 1 -> 7
    encodeRepertoire.forEach(function (chr, z) {
      lookupD[chr] = [numZBits, z];
    });
  });
  var decode = function decode(str) {
    var length = str.length;

    // This length is a guess. There's a chance we allocate one more byte here
    // than we actually need. But we can count and slice it off later
    var uint8Array = new Uint8Array(Math.floor(length * BITS_PER_CHAR / BITS_PER_BYTE));
    var numUint8s = 0;
    var uint8 = 0;
    var numUint8Bits = 0;
    for (var i = 0; i < length; i++) {
      var chr = str.charAt(i);
      if (!(chr in lookupD)) {
        throw new Error("Unrecognised Base32768 character: ".concat(chr));
      }
      var _lookupD$chr = _slicedToArray(lookupD[chr], 2),
        numZBits = _lookupD$chr[0],
        z = _lookupD$chr[1];
      if (numZBits !== BITS_PER_CHAR && i !== length - 1) {
        throw new Error('Secondary character found before end of input at position ' + String(i));
      }

      // Take most significant bit first
      for (var j = numZBits - 1; j >= 0; j--) {
        var bit = z >> j & 1;
        uint8 = (uint8 << 1) + bit;
        numUint8Bits++;
        if (numUint8Bits === BITS_PER_BYTE) {
          uint8Array[numUint8s] = uint8;
          numUint8s++;
          uint8 = 0;
          numUint8Bits = 0;
        }
      }
    }

    // Final padding bits! Requires special consideration!
    // Remember how we always pad with 1s?
    // Note: there could be 0 such bits, check still works though
    if (uint8 !== (1 << numUint8Bits) - 1) {
      throw new Error('Padding mismatch');
    }
    return new Uint8Array(uint8Array.buffer, 0, numUint8s);
  };

  // DEFLATE is a complex format; to read this code, you should probably check the RFC first:
  // https://tools.ietf.org/html/rfc1951
  // You may also wish to take a look at the guide I made about this program:
  // https://gist.github.com/101arrowz/253f31eb5abc3d9275ab943003ffecad
  // Some of the following code is similar to that of UZIP.js:
  // https://github.com/photopea/UZIP.js
  // However, the vast majority of the codebase has diverged from UZIP.js to increase performance and reduce bundle size.
  // Sometimes 0 will appear where -1 would be more appropriate. This is because using a uint
  // is better for memory in most engines (I *think*).

  // aliases for shorter compressed code (most minifers don't do this)
  var u8 = Uint8Array,
    u16 = Uint16Array,
    i32 = Int32Array;
  // fixed length extra bits
  var fleb = new u8([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, /* unused */0, 0, /* impossible */0]);
  // fixed distance extra bits
  var fdeb = new u8([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, /* unused */0, 0]);
  // code length index map
  var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
  // get base, reverse index map from extra bits
  var freb = function freb(eb, start) {
    var b = new u16(31);
    for (var i = 0; i < 31; ++i) {
      b[i] = start += 1 << eb[i - 1];
    }
    // numbers here are at max 18 bits
    var r = new i32(b[30]);
    for (var i = 1; i < 30; ++i) {
      for (var j = b[i]; j < b[i + 1]; ++j) {
        r[j] = j - b[i] << 5 | i;
      }
    }
    return {
      b: b,
      r: r
    };
  };
  var _a = freb(fleb, 2),
    fl = _a.b,
    revfl = _a.r;
  // we can ignore the fact that the other numbers are wrong; they never happen anyway
  fl[28] = 258, revfl[258] = 28;
  var _b = freb(fdeb, 0),
    fd = _b.b;
  // map of value to reverse (assuming 16 bits)
  var rev = new u16(32768);
  for (var i$1 = 0; i$1 < 32768; ++i$1) {
    // reverse table algorithm from SO
    var x = (i$1 & 0xAAAA) >> 1 | (i$1 & 0x5555) << 1;
    x = (x & 0xCCCC) >> 2 | (x & 0x3333) << 2;
    x = (x & 0xF0F0) >> 4 | (x & 0x0F0F) << 4;
    rev[i$1] = ((x & 0xFF00) >> 8 | (x & 0x00FF) << 8) >> 1;
  }
  // create huffman tree from u8 "map": index -> code length for code index
  // mb (max bits) must be at most 15
  // TODO: optimize/split up?
  var hMap = function hMap(cd, mb, r) {
    var s = cd.length;
    // index
    var i = 0;
    // u16 "map": index -> # of codes with bit length = index
    var l = new u16(mb);
    // length of cd must be 288 (total # of codes)
    for (; i < s; ++i) {
      if (cd[i]) ++l[cd[i] - 1];
    }
    // u16 "map": index -> minimum code for bit length = index
    var le = new u16(mb);
    for (i = 1; i < mb; ++i) {
      le[i] = le[i - 1] + l[i - 1] << 1;
    }
    var co;
    if (r) {
      // u16 "map": index -> number of actual bits, symbol for code
      co = new u16(1 << mb);
      // bits to remove for reverser
      var rvb = 15 - mb;
      for (i = 0; i < s; ++i) {
        // ignore 0 lengths
        if (cd[i]) {
          // num encoding both symbol and bits read
          var sv = i << 4 | cd[i];
          // free bits
          var r_1 = mb - cd[i];
          // start value
          var v = le[cd[i] - 1]++ << r_1;
          // m is end value
          for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
            // every 16 bit value starting with the code yields the same result
            co[rev[v] >> rvb] = sv;
          }
        }
      }
    } else {
      co = new u16(s);
      for (i = 0; i < s; ++i) {
        if (cd[i]) {
          co[i] = rev[le[cd[i] - 1]++] >> 15 - cd[i];
        }
      }
    }
    return co;
  };
  // fixed length tree
  var flt = new u8(288);
  for (var i$1 = 0; i$1 < 144; ++i$1) flt[i$1] = 8;
  for (var i$1 = 144; i$1 < 256; ++i$1) flt[i$1] = 9;
  for (var i$1 = 256; i$1 < 280; ++i$1) flt[i$1] = 7;
  for (var i$1 = 280; i$1 < 288; ++i$1) flt[i$1] = 8;
  // fixed distance tree
  var fdt = new u8(32);
  for (var i$1 = 0; i$1 < 32; ++i$1) fdt[i$1] = 5;
  // fixed length map
  var flrm = /*#__PURE__*/hMap(flt, 9, 1);
  // fixed distance map
  var fdrm = /*#__PURE__*/hMap(fdt, 5, 1);
  // find max of array
  var max = function max(a) {
    var m = a[0];
    for (var i = 1; i < a.length; ++i) {
      if (a[i] > m) m = a[i];
    }
    return m;
  };
  // read d, starting at bit p and mask with m
  var bits = function bits(d, p, m) {
    var o = p / 8 | 0;
    return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
  };
  // read d, starting at bit p continuing for at least 16 bits
  var bits16 = function bits16(d, p) {
    var o = p / 8 | 0;
    return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
  };
  // get end of byte
  var shft = function shft(p) {
    return (p + 7) / 8 | 0;
  };
  // typed array slice - allows garbage collector to free original reference,
  // while being more compatible than .slice
  var slc = function slc(v, s, e) {
    if (s == null || s < 0) s = 0;
    if (e == null || e > v.length) e = v.length;
    // can't use .constructor in case user-supplied
    return new u8(v.subarray(s, e));
  };
  // error codes
  var ec = ['unexpected EOF', 'invalid block type', 'invalid length/literal', 'invalid distance', 'stream finished', 'no stream handler',,
  // determined by compression function
  'no callback', 'invalid UTF-8 data', 'invalid extra field', 'date not in range 1980-2099', 'filename too long', 'stream finishing', 'invalid zip data',
  // determined by unknown compression method
  'comment too long'];
  var err = function err(ind, msg, nt) {
    var e = new Error(msg || ec[ind]);
    e.code = ind;
    if (Error.captureStackTrace) Error.captureStackTrace(e, err);
    if (!nt) throw e;
    return e;
  };
  // expands raw DEFLATE data
  var inflt = function inflt(dat, st, buf, dict) {
    // source length       dict length                  total bits
    var sl = dat.length,
      dl = dict ? dict.length : 0,
      tbts = sl * 8;
    //    no buffer     final state
    var noBuf = !buf,
      fst = st.i;
    // have to estimate size
    var resize = noBuf || fst != 2;
    //  last chunk         bitpos           bytes
    var _final = st.f || 0,
      pos = st.p || 0,
      bt = st.b || 0,
      lm = st.l,
      dm = st.d,
      lbt = st.m,
      dbt = st.n;
    // skip empty context
    if (!sl || _final && !lm) return noBuf ? new u8(0) : buf.subarray(0, st.b || 0);
    // Assumes roughly 33% compression ratio average
    if (noBuf) buf = new u8(sl * 3);
    // ensure buffer can fit at least l elements
    var cbuf = function cbuf(l) {
      var bl = buf.length;
      // need to increase size to fit
      if (l > bl) {
        // Double or set to necessary, whichever is greater
        var nbuf = new u8(Math.max(bl * 2, l));
        nbuf.set(buf);
        buf = nbuf;
      }
    };
    do {
      if (!lm) {
        // BFINAL - this is only 1 when last chunk is next
        _final = bits(dat, pos, 1);
        // type: 0 = no compression, 1 = fixed huffman, 2 = dynamic huffman
        var type = bits(dat, pos + 1, 3);
        pos += 3;
        if (!type) {
          // go to end of byte boundary
          var s = shft(pos) + 4,
            l = dat[s - 4] | dat[s - 3] << 8,
            t = s + l;
          if (t > sl) {
            if (fst) err(0);
            break;
          }
          // ensure size
          if (resize) cbuf(bt + l);
          // Copy over uncompressed data
          buf.set(dat.subarray(s, Math.min(t, s + buf.length - bt)), bt);
          // Get new bitpos, update byte count
          st.b = bt += l, st.p = pos = t * 8, st.f = _final;
          continue;
        } else if (type == 1) lm = flrm, dm = fdrm, lbt = 9, dbt = 5;else if (type == 2) {
          //  literal                            lengths
          var hLit = bits(dat, pos, 31) + 257,
            hcLen = bits(dat, pos + 10, 15) + 4;
          var tl = hLit + bits(dat, pos + 5, 31) + 1;
          pos += 14;
          // length+distance tree
          var ldt = new u8(tl);
          // code length tree
          var clt = new u8(19);
          for (var i = 0; i < hcLen; ++i) {
            // use index map to get real code
            clt[clim[i]] = bits(dat, pos + i * 3, 7);
          }
          pos += hcLen * 3;
          // code lengths bits
          var clb = max(clt),
            clbmsk = (1 << clb) - 1;
          // code lengths map
          var clm = hMap(clt, clb, 1);
          for (var i = 0; i < tl;) {
            var r = clm[bits(dat, pos, clbmsk)];
            // bits read
            pos += r & 15;
            // symbol
            var s = r >> 4;
            // code length to copy
            if (s < 16) {
              ldt[i++] = s;
            } else {
              //  copy   count
              var c = 0,
                n = 0;
              if (s == 16) n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i - 1];else if (s == 17) n = 3 + bits(dat, pos, 7), pos += 3;else if (s == 18) n = 11 + bits(dat, pos, 127), pos += 7;
              while (n--) ldt[i++] = c;
            }
          }
          //    length tree                 distance tree
          var lt = ldt.subarray(0, hLit),
            dt = ldt.subarray(hLit);
          // max length bits
          lbt = max(lt);
          // max dist bits
          dbt = max(dt);
          lm = hMap(lt, lbt, 1);
          dm = hMap(dt, dbt, 1);
        } else err(1);
        if (pos > tbts) {
          if (fst) err(0);
          break;
        }
      }
      // Make sure the buffer can hold this + the largest possible addition
      // Maximum chunk size (practically, theoretically infinite) is 2^17
      if (resize) cbuf(bt + 131072);
      var lms = (1 << lbt) - 1,
        dms = (1 << dbt) - 1;
      var lpos = pos;
      for (;; lpos = pos) {
        // bits read, code
        var c = lm[bits16(dat, pos) & lms],
          sym = c >> 4;
        pos += c & 15;
        if (pos > tbts) {
          if (fst) err(0);
          break;
        }
        if (!c) err(2);
        if (sym < 256) buf[bt++] = sym;else if (sym == 256) {
          lpos = pos, lm = null;
          break;
        } else {
          var add = sym - 254;
          // no extra bits needed if less
          if (sym > 264) {
            // index
            var i = sym - 257,
              b = fleb[i];
            add = bits(dat, pos, (1 << b) - 1) + fl[i];
            pos += b;
          }
          // dist
          var d = dm[bits16(dat, pos) & dms],
            dsym = d >> 4;
          if (!d) err(3);
          pos += d & 15;
          var dt = fd[dsym];
          if (dsym > 3) {
            var b = fdeb[dsym];
            dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
          }
          if (pos > tbts) {
            if (fst) err(0);
            break;
          }
          if (resize) cbuf(bt + 131072);
          var end = bt + add;
          if (bt < dt) {
            var shift = dl - dt,
              dend = Math.min(dt, end);
            if (shift + bt < 0) err(3);
            for (; bt < dend; ++bt) buf[bt] = dict[shift + bt];
          }
          for (; bt < end; ++bt) buf[bt] = buf[bt - dt];
        }
      }
      st.l = lm, st.p = lpos, st.b = bt, st.f = _final;
      if (lm) _final = 1, st.m = lbt, st.d = dm, st.n = dbt;
    } while (!_final && (resize || bt < buf.length));
    // don't reallocate for streams or user buffers
    return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
  };
  // empty
  var et = /*#__PURE__*/new u8(0);
  function inflateSync(data, opts) {
    return inflt(data, {
      i: 2
    }, opts && opts.out, opts && opts.dictionary);
  }
  // text decoder
  var td = typeof TextDecoder != 'undefined' && /*#__PURE__*/new TextDecoder();
  // text decoder stream
  var tds = 0;
  try {
    td.decode(et, {
      stream: true
    });
    tds = 1;
  } catch (e) {}

  var CLR_OBJECT_HANDLE = Symbol('clr-object-handle');
  function hasId(obj) {
    // TODO: Are we going to have an issue here with pojo's with ids? e.g. an object from Memory which is just { id: 'xyz' }
    // We could address this by including an instanceof check here against known prototypes that go stale across ticks
    // e.g. World's GameObject
    return 'id' in obj;
  }
  var ObjectInterop = /*#__PURE__*/function () {
    function ObjectInterop() {
      _classCallCheck(this, ObjectInterop);
      _defineProperty(this, "_objectTrackingList", []);
      _defineProperty(this, "_objectTrackingListById", new Map());
      _defineProperty(this, "_nonExtensibleObjectTrackingMap", new WeakMap());
      _defineProperty(this, "_freeObjectHandleList", []);
      _defineProperty(this, "_nextObjectHandle", 0);
      _defineProperty(this, "_numBeginTrackingObjects", 0);
      _defineProperty(this, "_numReleaseTrackingObjects", 0);
      _defineProperty(this, "_numTotalTrackingObjects", 0);
    }
    _createClass(ObjectInterop, [{
      key: "numBeginTrackingObjects",
      get: function get() {
        return this._numBeginTrackingObjects;
      }
    }, {
      key: "numReleaseTrackingObjects",
      get: function get() {
        return this._numReleaseTrackingObjects;
      }
    }, {
      key: "numTotalTrackingObjects",
      get: function get() {
        return this._numTotalTrackingObjects;
      }
    }, {
      key: "loop",
      value: function loop() {
        this._numBeginTrackingObjects = 0;
        this._numReleaseTrackingObjects = 0;
      }
    }, {
      key: "releaseObjectHandle",
      value: function releaseObjectHandle(objectHandle) {
        var obj = this._objectTrackingList[objectHandle];
        if (obj == null) {
          return;
        }
        this._objectTrackingList[objectHandle] = undefined;
        if (hasId(obj) && this._objectTrackingListById.get(obj.id) === obj) {
          this._objectTrackingListById["delete"](obj.id);
        }
        this.clearObjectHandle(obj);
        ++this._numReleaseTrackingObjects;
        --this._numTotalTrackingObjects;
        this._freeObjectHandleList.push(objectHandle);
      }
    }, {
      key: "getObjectByHandle",
      value: function getObjectByHandle(objectHandle) {
        return this._objectTrackingList[objectHandle];
      }
    }, {
      key: "getObjectHandle",
      value: function getObjectHandle(obj) {
        var _obj$CLR_OBJECT_HANDL;
        return (_obj$CLR_OBJECT_HANDL = obj[CLR_OBJECT_HANDLE]) !== null && _obj$CLR_OBJECT_HANDL !== void 0 ? _obj$CLR_OBJECT_HANDL : this._nonExtensibleObjectTrackingMap.get(obj);
      }
    }, {
      key: "allocateObjectHandle",
      value: function allocateObjectHandle() {
        var _this$_freeObjectHand;
        return (_this$_freeObjectHand = this._freeObjectHandleList.pop()) !== null && _this$_freeObjectHand !== void 0 ? _this$_freeObjectHand : this._nextObjectHandle++;
      }
    }, {
      key: "assignObjectHandle",
      value: function assignObjectHandle(obj, newObjectHandle) {
        if (newObjectHandle == null) {
          newObjectHandle = this.allocateObjectHandle();
          ++this._numBeginTrackingObjects;
          ++this._numTotalTrackingObjects;
        }
        if (Object.isExtensible(obj)) {
          obj[CLR_OBJECT_HANDLE] = newObjectHandle;
        } else {
          this._nonExtensibleObjectTrackingMap.set(obj, newObjectHandle);
        }
        this._objectTrackingList[newObjectHandle] = obj;
        if (hasId(obj)) {
          this._objectTrackingListById.set(obj.id, obj);
        }
        return newObjectHandle;
      }
    }, {
      key: "clearObjectHandle",
      value: function clearObjectHandle(obj) {
        if (Object.isExtensible(obj)) {
          obj[CLR_OBJECT_HANDLE] = undefined;
        } else {
          this._nonExtensibleObjectTrackingMap["delete"](obj);
        }
      }
    }, {
      key: "replaceObject",
      value: function replaceObject(p0, newObj) {
        var objectHandle = typeof p0 === 'number' ? p0 : this.getObjectHandle(p0);
        if (objectHandle == null) {
          return;
        }
        var oldObj = typeof p0 === 'number' ? this._objectTrackingList[objectHandle] : p0;
        if (oldObj != null) {
          this.clearObjectHandle(oldObj);
        }
        return this.assignObjectHandle(newObj, objectHandle);
      }
    }, {
      key: "getOrAssignObjectHandle",
      value: function getOrAssignObjectHandle(obj) {
        var _objectHandle;
        var objectHandle = this.getObjectHandle(obj);
        if (objectHandle == null) {
          // It doesn't - if it has an id, see if we're already tracking a stale version of the game object
          if (hasId(obj)) {
            var previousVersion = this._objectTrackingListById.get(obj.id);
            if (previousVersion != null && previousVersion !== obj) {
              // Replace the previous version with this one and reuse the tracking id
              objectHandle = this.replaceObject(previousVersion, obj);
            }
          }
        }
        return (_objectHandle = objectHandle) !== null && _objectHandle !== void 0 ? _objectHandle : this.assignObjectHandle(obj);
      }
    }, {
      key: "visitTrackedObjects",
      value: function visitTrackedObjects(visitor) {
        for (var i = 0; i < this._nextObjectHandle; ++i) {
          var obj = this._objectTrackingList[i];
          if (obj == null) {
            continue;
          }
          visitor(obj);
        }
      }
    }]);
    return ObjectInterop;
  }();

  var INTEROP_VALUE_TYPE_NAMES = ['void', 'bool', 'byte', 'sbyte', 'ushort', 'short', 'uint', 'int', 'ulong', 'long', 'float', 'double', 'void*', 'char*', 'JSObject', '[]', 'Name', 'struct'];
  function stringifyParamSpec(paramSpec) {
    if (paramSpec.type === 15 /* InteropValueType.Array */ && paramSpec.elementSpec) {
      return "".concat(stringifyParamSpec(paramSpec.elementSpec), "[]");
    }
    return "".concat(INTEROP_VALUE_TYPE_NAMES[paramSpec.type]).concat(paramSpec.nullable ? '?' : '');
  }
  var EXCEPTION_PARAM_SPEC = {
    type: 13 /* InteropValueType.String */,
    nullable: false,
    nullAsUndefined: false
  };
  var InteropValueView = /*#__PURE__*/function () {
    function InteropValueView(_memory) {
      _classCallCheck(this, InteropValueView);
      _defineProperty(this, "_memory", void 0);
      _defineProperty(this, "ptr", 0);
      this._memory = _memory;
    }
    _createClass(InteropValueView, [{
      key: "booleanValue",
      get: function get() {
        return this.byteValue !== 0;
      },
      set: function set(value) {
        this.byteValue = value ? 1 : 0;
      }
    }, {
      key: "byteValue",
      get: function get() {
        return this._memory.readU8(this.ptr);
      },
      set: function set(value) {
        this._memory.writeU8(this.ptr, value);
      }
    }, {
      key: "sbyteValue",
      get: function get() {
        return this._memory.readI8(this.ptr);
      },
      set: function set(value) {
        this._memory.writeI8(this.ptr, value);
      }
    }, {
      key: "uint16Value",
      get: function get() {
        return this._memory.readU16(this.ptr);
      },
      set: function set(value) {
        this._memory.writeU16(this.ptr, value);
      }
    }, {
      key: "int16Value",
      get: function get() {
        return this._memory.readI16(this.ptr);
      },
      set: function set(value) {
        this._memory.writeI16(this.ptr, value);
      }
    }, {
      key: "uint32Value",
      get: function get() {
        return this._memory.readU32(this.ptr);
      },
      set: function set(value) {
        this._memory.writeU32(this.ptr, value);
      }
    }, {
      key: "int32Value",
      get: function get() {
        return this._memory.readI32(this.ptr);
      },
      set: function set(value) {
        this._memory.writeI32(this.ptr, value);
      }
    }, {
      key: "uint64Value",
      get: function get() {
        return this._memory.readU64(this.ptr);
      },
      set: function set(value) {
        this._memory.writeU64(this.ptr, value);
      }
    }, {
      key: "int64Value",
      get: function get() {
        return this._memory.readI64(this.ptr);
      },
      set: function set(value) {
        this._memory.writeI64(this.ptr, value);
      }
    }, {
      key: "singleValue",
      get: function get() {
        return this._memory.readF32(this.ptr);
      },
      set: function set(value) {
        this._memory.writeF32(this.ptr, value);
      }
    }, {
      key: "doubleValue",
      get: function get() {
        return this._memory.readF64(this.ptr);
      },
      set: function set(value) {
        this._memory.writeF64(this.ptr, value);
      }
    }, {
      key: "intPtrValue",
      get: function get() {
        return this._memory.readU32(this.ptr);
      },
      set: function set(value) {
        this._memory.writeU32(this.ptr, value);
      }
    }, {
      key: "jsHandle",
      get: function get() {
        return this._memory.readU32(this.ptr + 4);
      },
      set: function set(value) {
        this._memory.writeU32(this.ptr + 4, value);
      }
    }, {
      key: "gcHandle",
      get: function get() {
        return this._memory.readU32(this.ptr + 4);
      },
      set: function set(value) {
        this._memory.writeU32(this.ptr + 4, value);
      }
    }, {
      key: "structIndex",
      get: function get() {
        return this._memory.readI32(this.ptr + 4);
      },
      set: function set(value) {
        this._memory.writeI32(this.ptr + 4, value);
      }
    }, {
      key: "length",
      get: function get() {
        return this._memory.readI32(this.ptr + 8);
      },
      set: function set(value) {
        this._memory.writeI32(this.ptr + 8, value);
      }
    }, {
      key: "type",
      get: function get() {
        return this._memory.readU8(this.ptr + 12);
      },
      set: function set(value) {
        this._memory.writeU8(this.ptr + 12, value);
      }
    }, {
      key: "elementType",
      get: function get() {
        return this._memory.readU8(this.ptr + 13);
      },
      set: function set(value) {
        this._memory.writeU8(this.ptr + 13, value);
      }
    }, {
      key: "fieldKey",
      get: function get() {
        return this._memory.readU16(this.ptr + 14);
      },
      set: function set(value) {
        this._memory.writeU16(this.ptr + 14, value);
      }
    }, {
      key: "clear",
      value: function clear() {
        this._memory.writeU32(this.ptr, 0);
        this._memory.writeU32(this.ptr + 4, 0);
        this._memory.writeU32(this.ptr + 8, 0);
        this._memory.writeU32(this.ptr + 12, 0);
      }
    }, {
      key: "poison",
      value: function poison() {
        this._memory.writeU32(this.ptr, 0xCCCCCCCC);
        this._memory.writeU32(this.ptr + 4, 0xCCCCCCCC);
        this._memory.writeU32(this.ptr + 8, 0xCCCCCCCC);
        this._memory.writeU32(this.ptr + 12, 0xCCCCCCCC);
      }
    }, {
      key: "checkPtr",
      value: function checkPtr() {
        if (this.ptr === 0) {
          throw new Error("null ptr");
        }
        if (this.ptr % 8 !== 0) {
          throw new Error("misaligned ptr");
        }
      }
    }, {
      key: "validate",
      value: function validate() {
        var type = this.type;
        if (type > 17) {
          throw new Error("invalid type (".concat(type, ")"));
        }
        // const length = this.length;
        // if (length < 0 || length > 200 * 1024) { throw new Error(`invalid length (${length})`); }
      }
    }, {
      key: "toString",
      value: function toString() {
        var _INTEROP_VALUE_TYPE_N;
        switch (this.type) {
          case 0 /* InteropValueType.Void */:
            return "InteropValue[Void]";
          case 1 /* InteropValueType.U1 */:
            return "InteropValue[U1, value=".concat(this.booleanValue, "]");
          case 2 /* InteropValueType.U8 */:
            return "InteropValue[U8, value=".concat(this.byteValue, "]");
          case 3 /* InteropValueType.I8 */:
            return "InteropValue[I8, value=".concat(this.sbyteValue, "]");
          case 4 /* InteropValueType.U16 */:
            return "InteropValue[U16, value=".concat(this.uint16Value, "]");
          case 5 /* InteropValueType.I16 */:
            return "InteropValue[I16, value=".concat(this.int16Value, "]");
          case 6 /* InteropValueType.U32 */:
            return "InteropValue[U32, value=".concat(this.uint32Value, "]");
          case 7 /* InteropValueType.I32 */:
            return "InteropValue[I32, value=".concat(this.int32Value, "]");
          case 8 /* InteropValueType.U64 */:
            return "InteropValue[U64, value=".concat(this.uint64Value, "]");
          case 9 /* InteropValueType.I64 */:
            return "InteropValue[I64, value=".concat(this.int64Value, "]");
          case 10 /* InteropValueType.F32 */:
            return "InteropValue[F32, value=".concat(this.singleValue, "]");
          case 11 /* InteropValueType.F64 */:
            return "InteropValue[F64, value=".concat(this.doubleValue, "]");
          case 12 /* InteropValueType.Pointer */:
            return "InteropValue[Pointer, ptr=".concat(this.intPtrValue, ", length=").concat(this.length, "]");
          case 13 /* InteropValueType.String */:
            return "InteropValue[String, ptr=".concat(this.intPtrValue, ", length=").concat(this.length, "]");
          case 14 /* InteropValueType.Object */:
            return "InteropValue[Object, jsHandle=".concat(this.jsHandle, "]");
          case 15 /* InteropValueType.Array */:
            return "InteropValue[Array, ptr=".concat(this.intPtrValue, ", length=").concat(this.length, ", elementType=").concat((_INTEROP_VALUE_TYPE_N = INTEROP_VALUE_TYPE_NAMES[this.elementType]) !== null && _INTEROP_VALUE_TYPE_N !== void 0 ? _INTEROP_VALUE_TYPE_N : "unknown", "]");
          case 16 /* InteropValueType.Name */:
            return "InteropValue[Name, nameIndex=".concat(this.intPtrValue, "]");
          case 17 /* InteropValueType.Struct */:
            return "InteropValue[Struct, fieldPtr=".concat(this.intPtrValue, ", structIndex=").concat(this.structIndex, ", fieldCount=").concat(this.length, "]");
        }
      }
    }]);
    return InteropValueView;
  }();
  var IMPORT_BINDING_SCOPE = {
    EXCEPTION_PARAM_SPEC: EXCEPTION_PARAM_SPEC,
    InteropValueView: InteropValueView
  };
  var Interop = /*#__PURE__*/function () {
    function Interop(profileFn) {
      _classCallCheck(this, Interop);
      _defineProperty(this, "interopImport", void 0);
      _defineProperty(this, "_profileFn", void 0);
      _defineProperty(this, "_imports", {});
      _defineProperty(this, "_objects", new ObjectInterop());
      _defineProperty(this, "_boundImportList", []);
      _defineProperty(this, "_boundRawImportList", []);
      _defineProperty(this, "_boundImportSymbolList", []);
      _defineProperty(this, "_nameList", []);
      _defineProperty(this, "_nameTable", {});
      _defineProperty(this, "_structList", []);
      _defineProperty(this, "_memory", void 0);
      _defineProperty(this, "_numBoundImportInvokes", 0);
      _defineProperty(this, "_numImportBinds", 0);
      _defineProperty(this, "_timeInInterop", 0);
      _defineProperty(this, "_timeInJsUserCode", 0);
      this._profileFn = profileFn;
      this.interopImport = {};
      this.interopImport['bind-import'] = this.impBindImport.bind(this);
      this.interopImport['invoke-import'] = this.impInvokeImport.bind(this);
      this.interopImport['release-object-reference'] = this.impReleaseObjectReference.bind(this);
      this.interopImport['set-name'] = this.impSetName.bind(this);
      this.interopImport['define-struct'] = this.impDefineStruct.bind(this);
      this.interopImport['invoke-i-i'] = this.impInvoke_i_i.bind(this);
      this.interopImport['invoke-i-ii'] = this.impInvoke_i_ii.bind(this);
      this.interopImport['invoke-i-iii'] = this.impInvoke_i_iii.bind(this);
      this.interopImport['invoke-i-o'] = this.impInvoke_i_o.bind(this);
      this.interopImport['invoke-i-oi'] = this.impInvoke_i_oi.bind(this);
      this.interopImport['invoke-i-on'] = this.impInvoke_i_on.bind(this);
      this.interopImport['invoke-i-oii'] = this.impInvoke_i_oii.bind(this);
      this.interopImport['invoke-i-oo'] = this.impInvoke_i_oo.bind(this);
      this.interopImport['invoke-i-ooi'] = this.impInvoke_i_ooi.bind(this);
      this.interopImport['invoke-i-ooii'] = this.impInvoke_i_ooii.bind(this);
      this.interopImport['invoke-d-v'] = this.impInvoke_d_v.bind(this);
    }
    _createClass(Interop, [{
      key: "objects",
      get: function get() {
        return this._objects;
      }
    }, {
      key: "memory",
      get: function get() {
        return this._memory;
      },
      set: function set(value) {
        this._memory = value;
      }
    }, {
      key: "setImports",
      value: function setImports(moduleName, importTable) {
        this._imports[moduleName] = importTable;
      }
    }, {
      key: "loop",
      value: function loop() {
        this._numBoundImportInvokes = 0;
        this._numImportBinds = 0;
        this._timeInInterop = 0;
        this._timeInJsUserCode = 0;
        this._objects.loop();
        this._memory.freeAllTransient();
      }
    }, {
      key: "buildProfilerString",
      value: function buildProfilerString() {
        var phrases = ["".concat((this._timeInInterop * 100 | 0) / 100, " ms in interop"), "".concat((this._timeInJsUserCode * 100 | 0) / 100, " ms in screeps api"), "".concat(this._numBoundImportInvokes, " js interop calls"), "".concat(this._objects.numTotalTrackingObjects, " +").concat(this._objects.numBeginTrackingObjects, " -").concat(this._objects.numReleaseTrackingObjects, " tracked js objects")];
        if (this._numBoundImportInvokes > 0) {
          phrases.push("".concat(this._boundImportList.length, " +").concat(this._numImportBinds, " bound imports"));
        }
        return phrases.join(', ');
      }
    }, {
      key: "resolveImport",
      value: function resolveImport(moduleName, importTable, importName) {
        var segments = importName.split('.');
        var currentValue = importTable;
        var _iterator = _createForOfIteratorHelper(segments),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var segment = _step.value;
            if (currentValue == null || _typeof(currentValue) !== 'object') {
              throw new Error("unable to resolve import '".concat(importName, "' from module '").concat(moduleName, "' (one or more keys along the path did not resolve to an object)"));
            }
            currentValue = currentValue[segment];
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
        if (currentValue == null || typeof currentValue !== 'function') {
          throw new Error("unable to resolve import '".concat(importName, "' from module '").concat(moduleName, "' (the path did not resolve to a function)"));
        }
        return currentValue;
      }
    }, {
      key: "impBindImport",
      value: function impBindImport(moduleNamePtr, importNamePtr, returnParamSpec, paramSpecsPtr, paramSpecsCount) {
        this.memory.flush();
        var moduleName = this.stringToJs(moduleNamePtr);
        var importTable = this._imports[moduleName];
        if (!importTable) {
          throw new Error("unknown import module '".concat(moduleName, "'"));
        }
        var importName = this.stringToJs(importNamePtr);
        var importFunction = this.resolveImport(moduleName, importTable, importName);
        this._boundRawImportList.push(importFunction);
        var functionSpec = this.functionSpecToJs(returnParamSpec, paramSpecsPtr, paramSpecsCount);
        var importIndex = this._boundImportList.length;
        var boundImportFunction = this.createImportBinding(importFunction, functionSpec, importIndex);
        this._boundImportList.push(boundImportFunction);
        this._boundImportSymbolList.push({
          fullName: "".concat(moduleName, "::").concat(importName),
          functionSpec: functionSpec
        });
        ++this._numImportBinds;
        //console.log(this.stringifyImportBindingForDisplay(importIndex));
        return importIndex;
      }
    }, {
      key: "impInvokeImport",
      value: function impInvokeImport(importIndex, paramsBufferPtr) {
        var boundImportFunction = this._boundImportList[importIndex];
        if (!boundImportFunction) {
          throw new Error("attempt to invoke invalid import index ".concat(importIndex));
        }
        ++this._numBoundImportInvokes;
        return boundImportFunction(paramsBufferPtr);
      }
    }, {
      key: "impReleaseObjectReference",
      value: function impReleaseObjectReference(objectHandle) {
        this._objects.releaseObjectHandle(objectHandle);
      }
    }, {
      key: "impSetName",
      value: function impSetName(nameIndex, valuePtr) {
        this.memory.flush();
        var value = this.stringToJs(valuePtr);
        this._nameList[nameIndex] = value;
        this._nameTable[value] = nameIndex;
      }
    }, {
      key: "impDefineStruct",
      value: function impDefineStruct(numFields, encodedFieldsPtr) {
        this.memory.flush();
        var spec = {
          fieldSpecs: []
        };
        spec.fieldSpecs.length = numFields;
        try {
          this._memory.enterConstrainedRange(encodedFieldsPtr, numFields * 8, 1 /* MemoryArea.Stack */);
          for (var i = 0; i < numFields; ++i) {
            var fieldName = this.stringToJs(this._memory.readI32(encodedFieldsPtr));
            encodedFieldsPtr += 4;
            var paramSpec = this.paramSpecToJs(this._memory.readU32(encodedFieldsPtr));
            encodedFieldsPtr += 4;
            spec.fieldSpecs[i] = {
              fieldName: fieldName,
              paramSpec: paramSpec
            };
          }
          return this._structList.push(spec) - 1;
        } finally {
          this._memory.exitConstrainedRange();
        }
      }
    }, {
      key: "impInvoke_i_i",
      value: function impInvoke_i_i(importIndex, p0) {
        var boundImportFunction = this._boundRawImportList[importIndex];
        if (!boundImportFunction) {
          throw new Error("attempt to invoke invalid import index ".concat(importIndex));
        }
        ++this._numBoundImportInvokes;
        this.memory.flush();
        return boundImportFunction(p0);
      }
    }, {
      key: "impInvoke_i_ii",
      value: function impInvoke_i_ii(importIndex, p0, p1) {
        var boundImportFunction = this._boundRawImportList[importIndex];
        if (!boundImportFunction) {
          throw new Error("attempt to invoke invalid import index ".concat(importIndex));
        }
        ++this._numBoundImportInvokes;
        this.memory.flush();
        return boundImportFunction(p0, p1);
      }
    }, {
      key: "impInvoke_i_iii",
      value: function impInvoke_i_iii(importIndex, p0, p1, p2) {
        var boundImportFunction = this._boundRawImportList[importIndex];
        if (!boundImportFunction) {
          throw new Error("attempt to invoke invalid import index ".concat(importIndex));
        }
        ++this._numBoundImportInvokes;
        this.memory.flush();
        return boundImportFunction(p0, p1, p2);
      }
    }, {
      key: "impInvoke_i_o",
      value: function impInvoke_i_o(importIndex, p0) {
        var boundImportFunction = this._boundRawImportList[importIndex];
        if (!boundImportFunction) {
          throw new Error("attempt to invoke invalid import index ".concat(importIndex));
        }
        ++this._numBoundImportInvokes;
        this.memory.flush();
        return boundImportFunction(this._objects.getObjectByHandle(p0));
      }
    }, {
      key: "impInvoke_i_oi",
      value: function impInvoke_i_oi(importIndex, p0, p1) {
        var boundImportFunction = this._boundRawImportList[importIndex];
        if (!boundImportFunction) {
          throw new Error("attempt to invoke invalid import index ".concat(importIndex));
        }
        ++this._numBoundImportInvokes;
        this.memory.flush();
        return boundImportFunction(this._objects.getObjectByHandle(p0), p1);
      }
    }, {
      key: "impInvoke_i_on",
      value: function impInvoke_i_on(importIndex, p0, p1) {
        var boundImportFunction = this._boundRawImportList[importIndex];
        if (!boundImportFunction) {
          throw new Error("attempt to invoke invalid import index ".concat(importIndex));
        }
        ++this._numBoundImportInvokes;
        this.memory.flush();
        return boundImportFunction(this._objects.getObjectByHandle(p0), this._nameList[p1]);
      }
    }, {
      key: "impInvoke_i_oii",
      value: function impInvoke_i_oii(importIndex, p0, p1, p2) {
        var boundImportFunction = this._boundRawImportList[importIndex];
        if (!boundImportFunction) {
          throw new Error("attempt to invoke invalid import index ".concat(importIndex));
        }
        ++this._numBoundImportInvokes;
        this.memory.flush();
        return boundImportFunction(this._objects.getObjectByHandle(p0), p1, p2);
      }
    }, {
      key: "impInvoke_i_oo",
      value: function impInvoke_i_oo(importIndex, p0, p1) {
        var boundImportFunction = this._boundRawImportList[importIndex];
        if (!boundImportFunction) {
          throw new Error("attempt to invoke invalid import index ".concat(importIndex));
        }
        ++this._numBoundImportInvokes;
        this.memory.flush();
        return boundImportFunction(this._objects.getObjectByHandle(p0), this._objects.getObjectByHandle(p1));
      }
    }, {
      key: "impInvoke_i_ooi",
      value: function impInvoke_i_ooi(importIndex, p0, p1, p2) {
        var boundImportFunction = this._boundRawImportList[importIndex];
        if (!boundImportFunction) {
          throw new Error("attempt to invoke invalid import index ".concat(importIndex));
        }
        ++this._numBoundImportInvokes;
        this.memory.flush();
        return boundImportFunction(this._objects.getObjectByHandle(p0), this._objects.getObjectByHandle(p1), p2);
      }
    }, {
      key: "impInvoke_i_ooii",
      value: function impInvoke_i_ooii(importIndex, p0, p1, p2, p3) {
        var boundImportFunction = this._boundRawImportList[importIndex];
        if (!boundImportFunction) {
          throw new Error("attempt to invoke invalid import index ".concat(importIndex));
        }
        ++this._numBoundImportInvokes;
        this.memory.flush();
        return boundImportFunction(this._objects.getObjectByHandle(p0), this._objects.getObjectByHandle(p1), p2, p3);
      }
    }, {
      key: "impInvoke_d_v",
      value: function impInvoke_d_v(importIndex) {
        var boundImportFunction = this._boundRawImportList[importIndex];
        if (!boundImportFunction) {
          throw new Error("attempt to invoke invalid import index ".concat(importIndex));
        }
        ++this._numBoundImportInvokes;
        this.memory.flush();
        return boundImportFunction();
      }
    }, {
      key: "createImportBinding",
      value: function createImportBinding(importFunction, functionSpec, importIndex) {
        var lines = [];
        lines.push("var t0 = this._profileFn();");
        lines.push("this._memory.flush();");
        lines.push("this._memory.enterConstrainedRange(paramsBufferPtr, ".concat((functionSpec.paramSpecs.length + 2) * 16, ");"));
        lines.push("var argView = new scope.InteropValueView(this._memory);");
        lines.push("var returnValPtr = paramsBufferPtr;");
        lines.push("var exceptionValPtr = paramsBufferPtr + 16;");
        lines.push("var argsPtr = exceptionValPtr + 16;");
        var paramList = '';
        if (functionSpec.paramSpecs.length > 0) {
          var paramListArr = [];
          for (var i = 0; i < functionSpec.paramSpecs.length; ++i) {
            lines.push("var arg".concat(i, ";"));
            paramListArr.push("arg".concat(i));
          }
          paramList = paramListArr.join(', ');
          lines.push("try {");
          lines.push("  argView.ptr = argsPtr;");
          for (var _i = 0; _i < functionSpec.paramSpecs.length; ++_i) {
            lines.push("  arg".concat(_i, " = this.marshalToJs(argView, functionSpec.paramSpecs[").concat(_i, "]);"));
            lines.push("  argView.ptr += 16;");
          }
          lines.push("} catch (err) {");
          lines.push("  this._memory.exitConstrainedRange();");
          lines.push("  throw new Error(this.stringifyImportBindingForDisplay(".concat(importIndex, ") + ': ' + err.stack);"));
          lines.push("}");
        }
        lines.push("var t1 = this._profileFn();");
        lines.push("this._timeInInterop += (t1 - t0);");
        lines.push("var returnVal;");
        lines.push("try {");
        lines.push("  returnVal = importFunction(".concat(paramList, ");"));
        lines.push("  this._memory.flush();");
        lines.push("  argView.ptr = returnValPtr;");
        lines.push("  this.marshalToClr(argView, functionSpec.returnSpec, returnVal);");
        lines.push("  return 1;");
        lines.push("} catch (err) {");
        lines.push("  argView.ptr = exceptionValPtr;");
        lines.push("  this.marshalToClr(argView, scope.EXCEPTION_PARAM_SPEC, err.stack);");
        lines.push("} finally {");
        lines.push("  var t2 = this._profileFn();");
        lines.push("  this._timeInJsUserCode += (t2 - t1);");
        lines.push("  this._memory.exitConstrainedRange();");
        lines.push("}");
        var compiler = Function("return function import_binding_".concat(importIndex, "(scope, importFunction, functionSpec, paramsBufferPtr) {\n").concat(lines.join('\n'), "\n};"));
        return compiler().bind(this, IMPORT_BINDING_SCOPE, importFunction, functionSpec);
      }
    }, {
      key: "marshalToJs",
      value: function marshalToJs(interopValue, paramSpec) {
        var _paramSpec$elementSpe, _INTEROP_VALUE_TYPE_N3;
        var valueType = interopValue.type;
        if (valueType === 0 /* InteropValueType.Void */ && paramSpec.nullable) {
          return paramSpec.nullAsUndefined ? undefined : null;
        }
        if (paramSpec.type === 15 /* InteropValueType.Array */ && ((_paramSpec$elementSpe = paramSpec.elementSpec) === null || _paramSpec$elementSpe === void 0 ? void 0 : _paramSpec$elementSpe.type) === 13 /* InteropValueType.String */ && valueType === 15 /* InteropValueType.Array */) {
          return this.stringArrayToJs(interopValue.intPtrValue, interopValue.length, paramSpec.elementSpec);
        }
        if (paramSpec.type === 7 /* InteropValueType.I32 */ && valueType === 12 /* InteropValueType.Pointer */) {
          return interopValue.intPtrValue;
        }
        if (valueType !== paramSpec.type) {
          var _INTEROP_VALUE_TYPE_N2;
          throw new Error("failed to marshal ".concat(stringifyParamSpec(paramSpec), " from '").concat((_INTEROP_VALUE_TYPE_N2 = INTEROP_VALUE_TYPE_NAMES[valueType]) !== null && _INTEROP_VALUE_TYPE_N2 !== void 0 ? _INTEROP_VALUE_TYPE_N2 : 'unknown', "'"));
        }
        switch (paramSpec.type) {
          case 0 /* InteropValueType.Void */:
            return undefined;
          case 1 /* InteropValueType.U1 */:
            return interopValue.booleanValue;
          case 2 /* InteropValueType.U8 */:
            return interopValue.byteValue;
          case 3 /* InteropValueType.I8 */:
            return interopValue.sbyteValue;
          case 4 /* InteropValueType.U16 */:
            return interopValue.uint16Value;
          case 5 /* InteropValueType.I16 */:
            return interopValue.int16Value;
          case 6 /* InteropValueType.U32 */:
            return interopValue.uint32Value;
          case 7 /* InteropValueType.I32 */:
            return interopValue.int32Value;
          case 8 /* InteropValueType.U64 */:
            return interopValue.uint64Value;
          case 9 /* InteropValueType.I64 */:
            return interopValue.int64Value;
          case 10 /* InteropValueType.F32 */:
            return interopValue.singleValue;
          case 11 /* InteropValueType.F64 */:
            return interopValue.doubleValue;
          case 12 /* InteropValueType.Pointer */:
            return this._memory.getDataView(interopValue.intPtrValue, interopValue.length);
          case 13 /* InteropValueType.String */:
            return this.stringToJs(interopValue.intPtrValue, interopValue.length);
          case 14 /* InteropValueType.Object */:
            return this._objects.getObjectByHandle(interopValue.jsHandle);
          case 15 /* InteropValueType.Array */:
            if (paramSpec.elementSpec == null) {
              throw new Error("malformed param spec (array with no element spec)");
            }
            return this.arrayToJs(interopValue.intPtrValue, interopValue.length, paramSpec.elementSpec);
          case 16 /* InteropValueType.Name */:
            return this._nameList[interopValue.int32Value];
          case 17 /* InteropValueType.Struct */:
            return this.structToJs(interopValue.structIndex, interopValue.intPtrValue, interopValue.length);
          default:
            throw new Error("failed to marshal ".concat(stringifyParamSpec(paramSpec), " from '").concat((_INTEROP_VALUE_TYPE_N3 = INTEROP_VALUE_TYPE_NAMES[valueType]) !== null && _INTEROP_VALUE_TYPE_N3 !== void 0 ? _INTEROP_VALUE_TYPE_N3 : 'unknown', "'"));
        }
      }
    }, {
      key: "marshalToClr",
      value: function marshalToClr(interopValue, paramSpec, value) {
        if (value == null) {
          if (paramSpec.nullable || paramSpec.type === 0 /* InteropValueType.Void */) {
            interopValue.type = 0 /* InteropValueType.Void */;
            return;
          }
          throw new Error("failed to marshal null as '".concat(stringifyParamSpec(paramSpec), "'"));
        }
        switch (paramSpec.type) {
          case 0 /* InteropValueType.Void */:
            interopValue.type = 0 /* InteropValueType.Void */;
            break;
          case 1 /* InteropValueType.U1 */:
            interopValue.booleanValue = !!value;
            interopValue.type = 1 /* InteropValueType.U1 */;
            break;
          case 2 /* InteropValueType.U8 */:
          case 3 /* InteropValueType.I8 */:
          case 4 /* InteropValueType.U16 */:
          case 5 /* InteropValueType.I16 */:
          case 6 /* InteropValueType.U32 */:
          case 7 /* InteropValueType.I32 */:
          case 8 /* InteropValueType.U64 */:
          case 9 /* InteropValueType.I64 */:
          case 10 /* InteropValueType.F32 */:
          case 11 /* InteropValueType.F64 */:
            if (typeof value === 'number') {
              this.marshalNumericToClr(interopValue, paramSpec, value);
              break;
            }
            if (value instanceof BigInt) {
              throw new Error("failed to marshal BigInt as '".concat(stringifyParamSpec(paramSpec), "' (not yet implemented)"));
            }
            throw new Error("failed to marshal non-numeric as '".concat(stringifyParamSpec(paramSpec), "'"));
          // case InteropValueType.Ptr: return;
          case 13 /* InteropValueType.String */:
            var str = typeof value === 'string' ? value : "".concat(value);
            interopValue.intPtrValue = this.stringToClr(str);
            interopValue.length = str.length;
            interopValue.type = 13 /* InteropValueType.String */;
            break;
          case 14 /* InteropValueType.Object */:
            if (_typeof(value) !== 'object' && typeof value !== 'function') {
              throw new Error("failed to marshal ".concat(_typeof(value), " as '").concat(stringifyParamSpec(paramSpec), "' (not an object)"));
            }
            interopValue.jsHandle = this._objects.getOrAssignObjectHandle(value);
            interopValue.type = 14 /* InteropValueType.Object */;
            break;
          case 15 /* InteropValueType.Array */:
            if (paramSpec.elementSpec == null) {
              throw new Error("malformed param spec (array with no element spec)");
            }
            if (!Array.isArray(value)) {
              //value = [value];
              // TODO: We could have a param spec flag that wraps single values in arrays in case we need to support apis that sometimes returns an array and sometimes a single value
              throw new Error("failed to marshal ".concat(_typeof(value), " as '").concat(stringifyParamSpec(paramSpec), "' (not an array)"));
            }
            if (paramSpec.elementSpec.type === 13 /* InteropValueType.String */) {
              interopValue.intPtrValue = this.stringArrayToClr(value, paramSpec.elementSpec);
              interopValue.elementType = 13 /* InteropValueType.String */;
            } else {
              interopValue.intPtrValue = this.arrayToClr(value, paramSpec.elementSpec);
              interopValue.elementType = paramSpec.elementSpec.type;
            }
            interopValue.length = value.length;
            interopValue.type = 15 /* InteropValueType.Array */;
            break;
          case 16 /* InteropValueType.Name */:
            var valueAsStr = typeof value === 'string' ? value : "".concat(value);
            var nameIndex = this._nameTable[valueAsStr];
            if (nameIndex == null) {
              interopValue.intPtrValue = this.stringToClr(valueAsStr);
              interopValue.length = valueAsStr.length;
              interopValue.type = 13 /* InteropValueType.String */;
            } else {
              interopValue.intPtrValue = nameIndex;
              interopValue.type = 16 /* InteropValueType.Name */;
            }
            break;
          case 17 /* InteropValueType.Struct */:
            if (_typeof(value) !== 'object' && typeof value !== 'function') {
              throw new Error("failed to marshal ".concat(_typeof(value), " as '").concat(stringifyParamSpec(paramSpec), "' (not an object)"));
            }
            if (interopValue.type !== 17 /* InteropValueType.Struct */) {
              throw new Error("failed to marshal ".concat(_typeof(value), " as '").concat(stringifyParamSpec(paramSpec), "' (return InteropValue was not initialised correctly))"));
            }
            this.structToClr(interopValue.structIndex, interopValue.intPtrValue, interopValue.length, value);
            break;
          default:
            throw new Error("failed to marshal '".concat(_typeof(value), "' as '").concat(stringifyParamSpec(paramSpec), "' (not yet implemented)"));
        }
      }
    }, {
      key: "marshalNumericToClr",
      value: function marshalNumericToClr(interopValue, paramSpec, value) {
        switch (paramSpec.type) {
          case 2 /* InteropValueType.U8 */:
            interopValue.byteValue = value;
            break;
          case 3 /* InteropValueType.I8 */:
            interopValue.sbyteValue = value;
            break;
          case 4 /* InteropValueType.U16 */:
            interopValue.uint16Value = value;
            break;
          case 5 /* InteropValueType.I16 */:
            interopValue.int16Value = value;
            break;
          case 6 /* InteropValueType.U32 */:
            interopValue.uint32Value = value;
            break;
          case 7 /* InteropValueType.I32 */:
            interopValue.int32Value = value;
            break;
          case 8 /* InteropValueType.U64 */:
            interopValue.uint64Value = BigInt(value);
            break;
          case 9 /* InteropValueType.I64 */:
            interopValue.int64Value = BigInt(value);
            break;
          case 10 /* InteropValueType.F32 */:
            interopValue.singleValue = value;
            break;
          case 11 /* InteropValueType.F64 */:
            interopValue.doubleValue = value;
            break;
          default:
            throw new Error("failed to marshal numeric as '".concat(stringifyParamSpec(paramSpec), "' (not yet implemented)"));
        }
        interopValue.type = paramSpec.type;
      }
    }, {
      key: "stringToJs",
      value: function stringToJs(stringPtr, stringLen) {
        try {
          this._memory.enterConstrainedRange(stringPtr, stringLen != null ? stringLen * 2 : 2 * 2 * 1024 * 1024, 5 /* MemoryArea.Any */); // assuming they will never try and copy a string larger than 2m characters to JS
          return stringLen != null ? this._memory.readString(stringPtr, stringLen) : this._memory.readNullTerminatedString(stringPtr);
        } finally {
          this._memory.exitConstrainedRange();
        }
      }
    }, {
      key: "stringToClr",
      value: function stringToClr(str) {
        var strPtr = this._memory.allocateTransient(str.length * 2, 2);
        try {
          this._memory.enterConstrainedRange(strPtr, str.length * 2, 3 /* MemoryArea.TransientPage */);
          this._memory.writeString(strPtr, str, false);
          return strPtr;
        } finally {
          this._memory.exitConstrainedRange();
        }
      }
    }, {
      key: "arrayToJs",
      value: function arrayToJs(arrayPtr, arrayLen, elementSpec) {
        try {
          this._memory.enterConstrainedRange(arrayPtr, arrayLen * 16, 4 /* MemoryArea.AnyNonData */);
          var result = [];
          result.length = arrayLen;
          if (arrayLen > 0) {
            var elementView = new InteropValueView(this._memory);
            elementView.ptr = arrayPtr;
            for (var i = 0; i < arrayLen; ++i) {
              elementView.validate();
              result[i] = this.marshalToJs(elementView, elementSpec);
              elementView.ptr += 16;
            }
          }
          return result;
        } finally {
          this._memory.exitConstrainedRange();
        }
      }
    }, {
      key: "arrayToClr",
      value: function arrayToClr(value, elementSpec) {
        if (value.length === 0) {
          return 0;
        }
        var arrPtr = this._memory.allocateTransient(value.length * 16, 16);
        try {
          this._memory.enterConstrainedRange(arrPtr, value.length * 16, 3 /* MemoryArea.TransientPage */);
          var elementView = new InteropValueView(this._memory);
          elementView.ptr = arrPtr;
          for (var i = 0; i < value.length; ++i) {
            elementView.poison();
            this.marshalToClr(elementView, elementSpec, value[i]);
            elementView.ptr += 16;
          }
          return arrPtr;
        } finally {
          this._memory.exitConstrainedRange();
        }
      }
    }, {
      key: "stringArrayToJs",
      value: function stringArrayToJs(arrayPtr, arrayLen, elementSpec) {
        try {
          this._memory.enterConstrainedRange(arrayPtr, 2 * 2 * 1024 * 1024, 4 /* MemoryArea.AnyNonData */);
          var result = [];
          result.length = arrayLen;
          for (var i = 0; i < arrayLen; ++i) {
            var code = void 0;
            if (elementSpec.nullable) {
              code = this._memory.readU16(arrayPtr);
              arrayPtr += 2;
              if (code === 0) {
                result[i] = elementSpec.nullAsUndefined ? undefined : null;
                break;
              }
            }
            var str = this._memory.readNullTerminatedString(arrayPtr);
            arrayPtr += (str.length + 1) * 2;
            result[i] = str;
          }
          return result;
        } finally {
          this._memory.exitConstrainedRange();
        }
      }
    }, {
      key: "stringArrayToClr",
      value: function stringArrayToClr(value, elementSpec) {
        var bufferSize = 0;
        var tmp = [];
        tmp.length = value.length;
        for (var i = 0; i < value.length; ++i) {
          var element = value[i];
          if (elementSpec.nullable) {
            ++bufferSize;
            if (element == null) {
              continue;
            }
          }
          var str = typeof element === 'string' ? element : "".concat(element);
          bufferSize += str.length + 1;
          tmp[i] = str;
        }
        var strPtr = this._memory.allocateTransient(bufferSize * 2, 2);
        try {
          this._memory.enterConstrainedRange(strPtr, bufferSize * 2, 3 /* MemoryArea.TransientPage */);
          var charPtr = strPtr;
          for (var _i2 = 0; _i2 < value.length; ++_i2) {
            var _element = tmp[_i2];
            if (elementSpec.nullable) {
              this._memory.writeU16(charPtr, _element != null ? 1 : 0);
              charPtr += 2;
              if (_element == null) {
                continue;
              }
            }
            this._memory.writeString(charPtr, _element, true);
            charPtr += (_element.length + 1) * 2;
          }
          return strPtr;
        } finally {
          this._memory.exitConstrainedRange();
        }
      }
    }, {
      key: "structToClr",
      value: function structToClr(structIndex, fieldPtr, fieldCount, obj) {
        var structSpec = this._structList[structIndex];
        if (structSpec == null) {
          throw new Error("failed to marshal struct ".concat(structIndex, " (invalid struct index)"));
        }
        var useFieldKeys = fieldCount !== structSpec.fieldSpecs.length;
        try {
          this._memory.enterConstrainedRange(fieldPtr, fieldCount * 16, 1 /* MemoryArea.Stack */);
          var fieldView = new InteropValueView(this._memory);
          fieldView.ptr = fieldPtr;
          for (var i = 0; i < fieldCount; ++i) {
            var fieldKey = useFieldKeys ? fieldView.fieldKey : i;
            var fieldSpec = structSpec.fieldSpecs[fieldKey];
            if (!fieldSpec) {
              throw new Error("failed to marshal struct ".concat(structIndex, " field ").concat(i, " to clr (field key ").concat(fieldKey, " did not refer to a field)"));
            }
            var value = obj != null ? obj[fieldSpec.fieldName] : null;
            this.marshalToClr(fieldView, fieldSpec.paramSpec, value);
            fieldView.ptr += 16;
          }
        } finally {
          this._memory.exitConstrainedRange();
        }
      }
    }, {
      key: "structToJs",
      value: function structToJs(structIndex, fieldPtr, fieldCount) {
        var structSpec = this._structList[structIndex];
        if (structSpec == null) {
          throw new Error("failed to marshal struct ".concat(structIndex, " (invalid struct index)"));
        }
        var result = {};
        var useFieldKeys = fieldCount !== structSpec.fieldSpecs.length;
        try {
          this._memory.enterConstrainedRange(fieldPtr, fieldCount * 16, 1 /* MemoryArea.Stack */);
          var fieldInteropValue = new InteropValueView(this._memory);
          fieldInteropValue.ptr = fieldPtr;
          for (var i = 0; i < fieldCount; ++i) {
            fieldInteropValue.validate();
            var fieldKey = useFieldKeys ? fieldInteropValue.fieldKey : i;
            var fieldSpec = structSpec.fieldSpecs[fieldKey];
            if (!fieldSpec) {
              throw new Error("failed to marshal struct ".concat(structIndex, " field ").concat(i, " from clr (field key ").concat(fieldKey, " did not refer to a field)"));
            }
            result[fieldSpec.fieldName] = this.marshalToJs(fieldInteropValue, fieldSpec.paramSpec);
            fieldInteropValue.ptr += 16;
          }
          return result;
        } finally {
          this._memory.exitConstrainedRange();
        }
      }
    }, {
      key: "paramSpecToJs",
      value: function paramSpecToJs(encodedParamSpec) {
        var type = encodedParamSpec >> 24;
        var flags = encodedParamSpec >> 16 & 0xff;
        var elementType = encodedParamSpec >> 8 & 0xff;
        var elementFlags = encodedParamSpec & 0xff;
        return {
          type: type,
          nullable: (flags & 1) === 1,
          nullAsUndefined: (flags & 2) === 2,
          elementSpec: elementType !== 0 /* InteropValueType.Void */ ? {
            type: elementType,
            nullable: (elementFlags & 1) === 1,
            nullAsUndefined: (elementFlags & 2) === 2
          } : undefined
        };
      }
    }, {
      key: "functionSpecToJs",
      value: function functionSpecToJs(returnParamSpec, paramSpecsPtr, paramSpecsCount) {
        var result = {
          returnSpec: this.paramSpecToJs(returnParamSpec),
          paramSpecs: []
        };
        for (var i = 0; i < paramSpecsCount; ++i) {
          var paramSpec = this.paramSpecToJs(this._memory.readU32(paramSpecsPtr));
          if (paramSpec.type === 0 /* InteropValueType.Void */) {
            break;
          }
          result.paramSpecs.push(paramSpec);
          paramSpecsPtr += 4;
        }
        return result;
      }
    }, {
      key: "stringifyValueForDisplay",
      value: function stringifyValueForDisplay(value) {
        if (value === undefined) {
          return 'undefined';
        }
        if (value === null) {
          return 'null';
        }
        if (typeof value === 'string') {
          return "'".concat(value, "'");
        }
        if (typeof value === 'number' || typeof value === 'boolean') {
          return "".concat(value);
        }
        if (Array.isArray(value)) {
          return "array[#".concat(value.length, ", %").concat(this._objects.getObjectHandle(value), "]");
        }
        if (_typeof(value) === 'object') {
          return "object[#".concat(Object.keys(value).length, ", %").concat(this._objects.getObjectHandle(value), "]");
        }
        return _typeof(value);
      }
    }, {
      key: "stringifyImportBindingForDisplay",
      value: function stringifyImportBindingForDisplay(importIndex) {
        var boundImportSymbol = this._boundImportSymbolList[importIndex];
        return "".concat(importIndex, ": ").concat(stringifyParamSpec(boundImportSymbol.functionSpec.returnSpec), " ").concat(boundImportSymbol.fullName, "(").concat(boundImportSymbol.functionSpec.paramSpecs.map(stringifyParamSpec).join(', '), ")");
      }
    }]);
    return Interop;
  }();

  var INITIAL_TRANSIENT_PAGE_SIZE = 128 * 1024;
  var WasmMemoryManager = /*#__PURE__*/function () {
    function WasmMemoryManager(exports) {
      _classCallCheck(this, WasmMemoryManager);
      _defineProperty(this, "_memory", void 0);
      _defineProperty(this, "_viewArrayBuffer", void 0);
      _defineProperty(this, "_u8", void 0);
      _defineProperty(this, "_i8", void 0);
      _defineProperty(this, "_u16", void 0);
      _defineProperty(this, "_i16", void 0);
      _defineProperty(this, "_u32", void 0);
      _defineProperty(this, "_i32", void 0);
      _defineProperty(this, "_f32", void 0);
      _defineProperty(this, "_f64", void 0);
      _defineProperty(this, "_dataView", void 0);
      _defineProperty(this, "_malloc", void 0);
      _defineProperty(this, "_free", void 0);
      _defineProperty(this, "_stackPointer", void 0);
      _defineProperty(this, "_heapBase", void 0);
      _defineProperty(this, "_stackHigh", void 0);
      _defineProperty(this, "_stackLow", void 0);
      _defineProperty(this, "_transientPage", void 0);
      _defineProperty(this, "_freeList", []);
      _defineProperty(this, "_stalePageList", []);
      _defineProperty(this, "_rangeMin", void 0);
      _defineProperty(this, "_rangeMax", void 0);
      _defineProperty(this, "_rangeStack", []);
      this._memory = exports.memory;
      this._viewArrayBuffer = this._memory.buffer;
      this._u8 = new Uint8Array(this._memory.buffer);
      this._i8 = new Int8Array(this._memory.buffer);
      this._u16 = new Uint16Array(this._memory.buffer);
      this._i16 = new Int16Array(this._memory.buffer);
      this._u32 = new Uint32Array(this._memory.buffer);
      this._i32 = new Int32Array(this._memory.buffer);
      this._f32 = new Float32Array(this._memory.buffer);
      this._f64 = new Float64Array(this._memory.buffer);
      this._dataView = new DataView(this._memory.buffer);
      this._malloc = exports.malloc;
      this._free = exports.free;
      this._stackPointer = exports.__stack_pointer;
      this._heapBase = exports.__heap_base.value;
      this._stackHigh = exports.__stack_high.value;
      this._stackLow = exports.__stack_low.value;
      this.reportGrowth();
      this._transientPage = this.createTransientPage(INITIAL_TRANSIENT_PAGE_SIZE);
    }
    _createClass(WasmMemoryManager, [{
      key: "reportGrowth",
      value: function reportGrowth() {
        {
          return;
        }
      }
    }, {
      key: "checkAlignment",
      value: function checkAlignment(ptr, alignment) {
        if (ptr % alignment !== 0) {
          throw new Error("alignment error - expected ".concat(alignment, ", was misaligned by ").concat(ptr % alignment));
        }
      }
    }, {
      key: "checkConstrainedRange",
      value: function checkConstrainedRange(ptr, sz) {
        var _this$_rangeMin, _this$_rangeMax;
        var min = (_this$_rangeMin = this._rangeMin) !== null && _this$_rangeMin !== void 0 ? _this$_rangeMin : 0;
        var max = (_this$_rangeMax = this._rangeMax) !== null && _this$_rangeMax !== void 0 ? _this$_rangeMax : this._memory.buffer.byteLength;
        if (ptr < min || ptr + sz > max) {
          throw new Error("constrained range error - expected within ".concat(min, "->").concat(max, ", got ").concat(ptr, "->").concat(ptr + sz));
        }
      }
    }, {
      key: "checkDetached",
      value: function checkDetached() {
        var _this$_viewArrayBuffe;
        if (this._memory.buffer !== this._viewArrayBuffer) {
          throw new Error("view array buffer has changed");
        }
        if ((_this$_viewArrayBuffe = this._viewArrayBuffer) !== null && _this$_viewArrayBuffe !== void 0 && _this$_viewArrayBuffe.detached) {
          throw new Error("view array buffer is detached");
        }
      }
    }, {
      key: "checkMemoryArea",
      value: function checkMemoryArea(ptr, sz, expected) {
        if (ptr < 0 || sz < 0 || ptr + sz > this._memory.buffer.byteLength) {
          throw new Error("pointer out of bounds (expected 0-".concat(this._memory.buffer.byteLength, ", got ").concat(ptr, "-").concat(ptr + sz, ")"));
        }
        if (expected === 5 /* MemoryArea.Any */) {
          return;
        }
        if (expected === 0 /* MemoryArea.Data */) {
          if (!WasmMemoryManager.fullyContainedInArea(ptr, sz, this._stackHigh, this._heapBase)) {
            throw new Error("pointer out of bounds (expected data area ".concat(this._stackHigh, "-").concat(this._heapBase, ", got ").concat(ptr, "-").concat(ptr + sz, ")"));
          }
          return;
        }
        if (WasmMemoryManager.intersectsArea(ptr, sz, this._stackHigh, this._heapBase)) {
          throw new Error("pointer out of bounds (expected not data area ".concat(this._stackHigh, "-").concat(this._heapBase, ", got ").concat(ptr, "-").concat(ptr + sz, ")"));
        }
        if (expected === 4 /* MemoryArea.AnyNonData */) {
          return;
        }
        if (expected === 1 /* MemoryArea.Stack */) {
          if (!WasmMemoryManager.fullyContainedInArea(ptr, sz, this._stackLow, this._stackHigh)) {
            throw new Error("pointer out of bounds (expected stack area ".concat(this._stackLow, "-").concat(this._stackHigh, ", got ").concat(ptr, "-").concat(ptr + sz, ")"));
          }
          return;
        }
        if (expected === 2 /* MemoryArea.Heap */) {
          if (!WasmMemoryManager.fullyContainedInArea(ptr, sz, this._heapBase, this._memory.buffer.byteLength)) {
            throw new Error("pointer out of bounds (expected heap area ".concat(this._heapBase, "-").concat(this._memory.buffer.byteLength, ", got ").concat(ptr, "-").concat(ptr + sz, ")"));
          }
          if (WasmMemoryManager.intersectsArea(ptr, sz, this._transientPage.ptr, this._transientPage.ptr + this._transientPage.size)) {
            throw new Error("pointer out of bounds (expected not transient page area ".concat(this._transientPage.ptr, "-").concat(this._transientPage.ptr + this._transientPage.size, ", got ").concat(ptr, "-").concat(ptr + sz, ")"));
          }
          return;
        }
        if (expected === 3 /* MemoryArea.TransientPage */) {
          if (!WasmMemoryManager.fullyContainedInArea(ptr, sz, this._transientPage.ptr, this._transientPage.ptr + this._transientPage.size)) {
            throw new Error("pointer out of bounds (expected transient page area ".concat(this._transientPage.ptr, "-").concat(this._transientPage.ptr + this._transientPage.size, ", got ").concat(ptr, "-").concat(ptr + sz, ")"));
          }
          return;
        }
      }
    }, {
      key: "checkStack",
      value: function checkStack() {
        var stackPtr = this._stackPointer.value;
        if (stackPtr < this._stackLow) {
          throw new Error("stack pointer is too low (".concat(stackPtr, " < ").concat(this._stackLow, ")"));
        }
        if (stackPtr > this._stackHigh) {
          throw new Error("stack pointer is too high (".concat(stackPtr, " > ").concat(this._stackHigh, ")"));
        }
      }
    }, {
      key: "writeU8",
      value: function writeU8(ptr, value) {
        this._u8[ptr] = value;
      }
    }, {
      key: "writeI8",
      value: function writeI8(ptr, value) {
        this._i8[ptr] = value;
      }
    }, {
      key: "writeU16",
      value: function writeU16(ptr, value) {
        this._u16[ptr >> 1] = value;
      }
    }, {
      key: "writeI16",
      value: function writeI16(ptr, value) {
        this._i16[ptr >> 1] = value;
      }
    }, {
      key: "writeU32",
      value: function writeU32(ptr, value) {
        this._u32[ptr >> 2] = value;
      }
    }, {
      key: "writeI32",
      value: function writeI32(ptr, value) {
        this._i32[ptr >> 2] = value;
      }
    }, {
      key: "writeU64",
      value: function writeU64(ptr, value) {
        this._dataView.setBigUint64(ptr, value, true);
      }
    }, {
      key: "writeI64",
      value: function writeI64(ptr, value) {
        this._dataView.setBigInt64(ptr, value, true);
      }
    }, {
      key: "writeF32",
      value: function writeF32(ptr, value) {
        this._f32[ptr >> 2] = value;
      }
    }, {
      key: "writeF64",
      value: function writeF64(ptr, value) {
        this._f64[ptr >> 3] = value;
      }
    }, {
      key: "writeString",
      value: function writeString(ptr, value, nullTerminated) {
        var first = ptr >> 1;
        for (var i = 0; i < value.length; ++i) {
          this._u16[first + i] = value.charCodeAt(i);
        }
        if (nullTerminated) {
          this._u16[first + value.length] = 0;
        }
      }
    }, {
      key: "writeBytes",
      value: function writeBytes(ptrOrDataView, bytes) {
        var ptr = typeof ptrOrDataView === "number" ? ptrOrDataView : ptrOrDataView.byteOffset;
        this._u8.set(bytes, ptr);
      }
    }, {
      key: "readU8",
      value: function readU8(ptr) {
        return this._u8[ptr];
      }
    }, {
      key: "readI8",
      value: function readI8(ptr) {
        return this._i8[ptr];
      }
    }, {
      key: "readU16",
      value: function readU16(ptr) {
        return this._u16[ptr >> 1];
      }
    }, {
      key: "readI16",
      value: function readI16(ptr) {
        return this._i16[ptr >> 1];
      }
    }, {
      key: "readU32",
      value: function readU32(ptr) {
        return this._u32[ptr >> 2];
      }
    }, {
      key: "readI32",
      value: function readI32(ptr) {
        return this._i32[ptr >> 2];
      }
    }, {
      key: "readU64",
      value: function readU64(ptr) {
        return this._dataView.getBigUint64(ptr, true);
      }
    }, {
      key: "readI64",
      value: function readI64(ptr) {
        return this._dataView.getBigInt64(ptr, true);
      }
    }, {
      key: "readF32",
      value: function readF32(ptr) {
        return this._f32[ptr >> 2];
      }
    }, {
      key: "readF64",
      value: function readF64(ptr) {
        return this._f64[ptr >> 3];
      }
    }, {
      key: "readNullTerminatedString",
      value: function readNullTerminatedString(ptr) {
        var result = "";
        var value = this.readU16(ptr);
        while (value !== 0) {
          result += String.fromCharCode(value);
          ptr += 2;
          value = this.readU16(ptr);
        }
        return result;
      }
    }, {
      key: "readString",
      value: function readString(ptr, length) {
        var result = "";
        var first = ptr >> 1;
        var last = first + length;
        for (var i = first; i < last; ++i) {
          result += String.fromCharCode(this._u16[i]);
        }
        return result;
      }
    }, {
      key: "getDataView",
      value: function getDataView(ptr, sz) {
        return new DataView(this._memory.buffer, ptr, sz);
      }
    }, {
      key: "getArrayView",
      value: function getArrayView(ptr, sz) {
        return new Uint8Array(this._memory.buffer, ptr, sz);
      }
    }, {
      key: "memcpy",
      value: function memcpy(dst, src, sz) {
        //this._u8.set(this._u8.subarray(src, src + sz), dst);
        this._u8.copyWithin(dst, src, src + sz);
      }
    }, {
      key: "enterConstrainedRange",
      value: function enterConstrainedRange(ptr, sz, expectedMemoryArea) {
        {
          return;
        }
      }
    }, {
      key: "exitConstrainedRange",
      value: function exitConstrainedRange() {
        {
          return;
        }
      }
    }, {
      key: "flush",
      value: function flush() {
        if (this._memory.buffer === this._viewArrayBuffer) {
          return;
        }
        this._viewArrayBuffer = this._memory.buffer;
        this._u8 = new Uint8Array(this._memory.buffer);
        this._i8 = new Int8Array(this._memory.buffer);
        this._u16 = new Uint16Array(this._memory.buffer);
        this._i16 = new Int16Array(this._memory.buffer);
        this._u32 = new Uint32Array(this._memory.buffer);
        this._i32 = new Int32Array(this._memory.buffer);
        this._f32 = new Float32Array(this._memory.buffer);
        this._f64 = new Float64Array(this._memory.buffer);
        this._dataView = new DataView(this._memory.buffer);
        this.reportGrowth();
      }
    }, {
      key: "allocateTransient",
      value: function allocateTransient(sz, alignment) {
        var pagePtr = this.allocateWithinTransientPage(sz, alignment);
        if (pagePtr !== 0) {
          return pagePtr;
        }
        // No space in any pages, allocate new
        var nextSize = Math.max(WasmMemoryManager.npo2(sz), this._transientPage.size * 2);
        this._freeList.push([this._transientPage.ptr, this._transientPage.size]);
        this._transientPage = this.createTransientPage(nextSize);
        pagePtr = this.allocateWithinTransientPage(sz, alignment);
        if (pagePtr === 0) {
          throw new Error("failed to allocate within transient page (pageHead=".concat(this._transientPage.head, ", pageSize=").concat(this._transientPage.size, ", sz=").concat(sz, ")"));
        }
        return pagePtr;
      }
    }, {
      key: "allocateWithinTransientPage",
      value: function allocateWithinTransientPage(sz, alignment) {
        var alignedHeadPtr = WasmMemoryManager.align(this._transientPage.ptr + this._transientPage.head, alignment);
        var newHead = alignedHeadPtr + sz - this._transientPage.ptr;
        if (newHead > this._transientPage.size) {
          return 0;
        }
        this._transientPage.head = newHead;
        return alignedHeadPtr;
      }
    }, {
      key: "createTransientPage",
      value: function createTransientPage(sz) {
        var page = {
          ptr: this._malloc(sz),
          head: 0,
          size: sz
        };
        this.flush();
        return page;
      }
    }, {
      key: "resetTransientPage",
      value: function resetTransientPage(page) {
        page.head = 0;
      }
    }, {
      key: "destroyTransientPage",
      value: function destroyTransientPage(page) {
        this.resetTransientPage(page);
        this._free(page.ptr);
        page.ptr = 0;
        page.size = 0;
      }
    }, {
      key: "freeAllTransient",
      value: function freeAllTransient() {
        {
          var _iterator2 = _createForOfIteratorHelper(this._stalePageList),
            _step2;
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              var page = _step2.value;
              this.destroyTransientPage(page);
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
          this._stalePageList.length = 0;
        }
        this._transientPage.head = 0;
      }
    }], [{
      key: "intersectsArea",
      value: function intersectsArea(ptr, sz, areaStart, areaEnd) {
        return !(ptr + sz <= areaStart || ptr >= areaEnd);
      }
    }, {
      key: "fullyContainedInArea",
      value: function fullyContainedInArea(ptr, sz, areaStart, areaEnd) {
        return ptr >= areaStart && ptr + sz <= areaEnd;
      }
    }, {
      key: "npo2",
      value: function npo2(v) {
        v += v === 0 ? 1 : 0;
        --v;
        v |= v >>> 1;
        v |= v >>> 2;
        v |= v >>> 4;
        v |= v >>> 8;
        v |= v >>> 16;
        return v + 1;
      }
    }, {
      key: "align",
      value: function align(v, alignment) {
        --alignment;
        return v + alignment & ~alignment;
      }
    }]);
    return WasmMemoryManager;
  }();

  var BaseBindings = /*#__PURE__*/function () {
    function BaseBindings(logFunc, interop) {
      _classCallCheck(this, BaseBindings);
      _defineProperty(this, "bindingsImport", void 0);
      _defineProperty(this, "imports", {});
      _defineProperty(this, "_interop", void 0);
      _defineProperty(this, "logFunc", void 0);
      _defineProperty(this, "_memory", void 0);
      _defineProperty(this, "_malloc", void 0);
      this.logFunc = logFunc;
      this._interop = interop;
      this.bindingsImport = {};
      this.setupImports();
    }
    _createClass(BaseBindings, [{
      key: "init",
      value: function init(exports, memory) {
        this._memory = memory;
        this._malloc = exports.malloc;
      }
    }, {
      key: "loop",
      value: function loop() {}
    }, {
      key: "setupImports",
      value: function setupImports() {}
    }, {
      key: "log",
      value: function log(text) {
        this.logFunc(text);
      }
    }]);
    return BaseBindings;
  }();

  var CPU_HALT_WHEN_NO_CHECKIN_FOR = 2;
  var RESOURCE_LIST = ["energy", "power", "H", "O", "U", "L", "K", "Z", "X", "G", "silicon", "metal", "biomass", "mist", "OH", "ZK", "UL", "UH", "UO", "KH", "KO", "LH", "LO", "ZH", "ZO", "GH", "GO", "UH2O", "UHO2", "KH2O", "KHO2", "LH2O", "LHO2", "ZH2O", "ZHO2", "GH2O", "GHO2", "XUH2O", "XUHO2", "XKH2O", "XKHO2", "XLH2O", "XLHO2", "XZH2O", "XZHO2", "XGH2O", "XGHO2", "ops", "utrium_bar", "lemergium_bar", "zynthium_bar", "keanium_bar", "ghodium_melt", "oxidant", "reductant", "purifier", "battery", "composite", "crystal", "liquid", "wire", "switch", "transistor", "microchip", "circuit", "device", "cell", "phlegm", "tissue", "muscle", "organoid", "organism", "alloy", "tube", "fixtures", "frame", "hydraulics", "machine", "condensate", "concentrate", "extract", "spirit", "emanation", "essence", "season", "score", "T", "token", "cpuUnlock", "pixel", "accessKey"]; // 89 total
  var RESOURCE_TO_ENUM_MAP = {};
  {
    var i = 0;
    for (var _i = 0, _RESOURCE_LIST = RESOURCE_LIST; _i < _RESOURCE_LIST.length; _i++) {
      var resourceName = _RESOURCE_LIST[_i];
      RESOURCE_TO_ENUM_MAP[resourceName] = i++;
    }
  }
  var BODYPART_LIST = ['move', 'work', 'carry', 'attack', 'ranged_attack', 'tough', 'heal', 'claim']; // 8 total
  var BODYPART_TO_ENUM_MAP = {};
  {
    var _i2 = 0;
    for (var _i3 = 0, _BODYPART_LIST = BODYPART_LIST; _i3 < _BODYPART_LIST.length; _i3++) {
      var bodyPart = _BODYPART_LIST[_i3];
      BODYPART_TO_ENUM_MAP[bodyPart] = _i2++;
    }
  }
  var TEMP_ROOM_COORD_A = [0, 0];
  var TEMP_ROOM_COORD_B = [0, 0];
  var WorldBindings = /*#__PURE__*/function (_BaseBindings) {
    _inherits(WorldBindings, _BaseBindings);
    var _super = _createSuper(WorldBindings);
    function WorldBindings() {
      var _this;
      _classCallCheck(this, WorldBindings);
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      _this = _super.call.apply(_super, [this].concat(args));
      _defineProperty(_assertThisInitialized(_this), "_lastCheckIn", 0);
      _defineProperty(_assertThisInitialized(_this), "_memoryCache", void 0);
      _defineProperty(_assertThisInitialized(_this), "_invoke_room_callback", void 0);
      _defineProperty(_assertThisInitialized(_this), "_invoke_cost_callback", void 0);
      _defineProperty(_assertThisInitialized(_this), "_invoke_route_callback", void 0);
      return _this;
    }
    _createClass(WorldBindings, [{
      key: "init",
      value: function init(exports, memoryManager) {
        _get(_getPrototypeOf(WorldBindings.prototype), "init", this).call(this, exports, memoryManager);
        this._invoke_room_callback = exports['screeps:screepsdotnet/botapi#invoke-room-callback'];
        this._invoke_cost_callback = exports['screeps:screepsdotnet/botapi#invoke-cost-callback'];
        this._invoke_route_callback = exports['screeps:screepsdotnet/botapi#invoke-route-callback'];
        this._memoryCache = Memory;
        this._memoryCache = RawMemory._parsed;
        this._lastCheckIn = Game.time;
      }
    }, {
      key: "loop",
      value: function loop() {
        _get(_getPrototypeOf(WorldBindings.prototype), "loop", this).call(this);
        // Memhack
        var _global = global;
        delete _global.Memory;
        _global.Memory = this._memoryCache;
        RawMemory._parsed = this._memoryCache;
        // Checkin
        var ticksSinceLestCheckIn = Game.time - this._lastCheckIn;
        if (ticksSinceLestCheckIn >= CPU_HALT_WHEN_NO_CHECKIN_FOR + 1) {
          Game.cpu.halt && Game.cpu.halt();
        } else if (ticksSinceLestCheckIn >= CPU_HALT_WHEN_NO_CHECKIN_FOR) {
          this.log("no checkin for ".concat(ticksSinceLestCheckIn, " ticks, halting cpu next tick..."));
        }
      }
    }, {
      key: "setupImports",
      value: function setupImports() {
        var _global$ScoreCollecto,
          _global$ScoreContaine,
          _global$Score,
          _global$Reactor,
          _global$StructureTerm,
          _this2 = this;
        _get(_getPrototypeOf(WorldBindings.prototype), "setupImports", this).call(this);
        this.bindingsImport['renew-object'] = this.impRenewObject.bind(this);
        this.bindingsImport['batch-renew-objects'] = this.impBatchRenewObjects.bind(this);
        this.bindingsImport['fetch-object-room-position'] = this.impFetchObjectRoomPosition.bind(this);
        this.bindingsImport['batch-fetch-object-room-positions'] = this.impBatchFetchObjectRoomPositions.bind(this);
        this.bindingsImport['get-object-by-id'] = this.impGetObjectById.bind(this);
        this.bindingsImport['get-object-id'] = this.impGetObjectId.bind(this);
        var _global = global;
        var gameConstructors = {
          StructureContainer: StructureContainer,
          StructureController: StructureController,
          StructureExtension: StructureExtension,
          StructureExtractor: StructureExtractor,
          StructureFactory: StructureFactory,
          StructureInvaderCore: StructureInvaderCore,
          StructureKeeperLair: StructureKeeperLair,
          StructureLab: StructureLab,
          StructureLink: StructureLink,
          StructureNuker: StructureNuker,
          StructureObserver: StructureObserver,
          StructurePowerBank: StructurePowerBank,
          StructurePowerSpawn: StructurePowerSpawn,
          StructurePortal: StructurePortal,
          StructureRampart: StructureRampart,
          StructureRoad: StructureRoad,
          StructureSpawn: StructureSpawn,
          StructureStorage: StructureStorage,
          StructureTerminal: StructureTerminal,
          StructureTower: StructureTower,
          StructureWall: StructureWall,
          OwnedStructure: OwnedStructure,
          Structure: Structure,
          Source: Source,
          Mineral: Mineral,
          Deposit: Deposit,
          Creep: Creep,
          PowerCreep: PowerCreep,
          Flag: Flag,
          Resource: Resource,
          ConstructionSite: ConstructionSite,
          Tombstone: Tombstone,
          Ruin: Ruin,
          RoomObject: RoomObject,
          Room: Room,
          RoomVisual: RoomVisual,
          Nuke: Nuke,
          ScoreCollector: (_global$ScoreCollecto = _global.ScoreCollector) !== null && _global$ScoreCollecto !== void 0 ? _global$ScoreCollecto : function () {},
          ScoreContainer: (_global$ScoreContaine = _global.ScoreContainer) !== null && _global$ScoreContaine !== void 0 ? _global$ScoreContaine : function () {},
          Score: (_global$Score = _global.Score) !== null && _global$Score !== void 0 ? _global$Score : function () {},
          Reactor: (_global$Reactor = _global.Reactor) !== null && _global$Reactor !== void 0 ? _global$Reactor : function () {},
          StructureTerminalNode: (_global$StructureTerm = _global.StructureTerminalNode) !== null && _global$StructureTerm !== void 0 ? _global$StructureTerm : function () {}
        };
        this.imports['object'] = {
          getConstructorOf: function getConstructorOf(x) {
            return Object.getPrototypeOf(x).constructor;
          },
          interpretDateTime: function interpretDateTime(x) {
            return x.getTime() / 1000;
          }
        };
        this.imports['game'] = {
          checkIn: function checkIn() {
            return _this2._lastCheckIn = Game.time;
          },
          getGameObj: function getGameObj() {
            return Game;
          },
          getMemoryObj: function getMemoryObj() {
            return _this2._memoryCache;
          },
          getConstantsObj: function getConstantsObj() {
            return global;
          },
          getRawMemoryObj: function getRawMemoryObj() {
            return RawMemory;
          },
          getPrototypes: function getPrototypes() {
            return gameConstructors;
          },
          createRoomPosition: function createRoomPosition(encodedInt) {
            var roomPosition = Object.create(RoomPosition.prototype);
            roomPosition.__packedPos = encodedInt;
            return roomPosition;
          },
          createCostMatrix: function createCostMatrix() {
            return new PathFinder.CostMatrix();
          },
          createRoomVisual: function createRoomVisual(roomName) {
            return new RoomVisual(roomName);
          },
          game: {
            getObjectById: function getObjectById(id) {
              return Game.getObjectById(id);
            },
            notify: function notify(message, groupInterval) {
              return Game.notify(message, groupInterval);
            }
          },
          interShardMemory: {
            getLocal: function getLocal() {
              return InterShardMemory.getLocal();
            },
            setLocal: function setLocal(value) {
              return InterShardMemory.setLocal(value);
            },
            getRemote: function getRemote(shard) {
              return InterShardMemory.getRemote(shard);
            }
          },
          map: {
            describeExits: function describeExits(roomName) {
              return Game.map.describeExits(roomName);
            },
            findExit: function findExit(fromRoom, toRoom, opts) {
              return Game.map.findExit(fromRoom, toRoom, opts);
            },
            findRoute: function findRoute(fromRoom, toRoom, opts) {
              return Game.map.findRoute(fromRoom, toRoom, opts);
            },
            getRoomLinearDistance: function getRoomLinearDistance(roomName1, roomName2, continuous) {
              return Game.map.getRoomLinearDistance(roomName1, roomName2, continuous);
            },
            getRoomTerrain: function getRoomTerrain(roomName) {
              return Game.map.getRoomTerrain(roomName);
            },
            getWorldSize: function getWorldSize() {
              return Game.map.getWorldSize();
            },
            hasTerminalConnection: function hasTerminalConnection(roomName1, roomName2) {
              var _Game$map$hasTerminal, _Game$map$hasTerminal2, _Game$map;
              return (_Game$map$hasTerminal = (_Game$map$hasTerminal2 = (_Game$map = Game.map).hasTerminalConnection) === null || _Game$map$hasTerminal2 === void 0 ? void 0 : _Game$map$hasTerminal2.call(_Game$map, roomName1, roomName2)) !== null && _Game$map$hasTerminal !== void 0 ? _Game$map$hasTerminal : true;
            },
            getRoomStatus: function getRoomStatus(roomName) {
              return Game.map.getRoomStatus(roomName);
            },
            getRouteCallbackObject: function getRouteCallbackObject() {
              return _this2.routeCallback.bind(_this2);
            }
          },
          market: {
            calcTransactionCost: function calcTransactionCost(amount, roomName1, roomName2) {
              return Game.market.calcTransactionCost(amount, roomName1, roomName2);
            },
            cancelOrder: function cancelOrder(orderId) {
              return Game.market.cancelOrder(orderId);
            },
            changeOrderPrice: function changeOrderPrice(orderId, newPrice) {
              return Game.market.changeOrderPrice(orderId, newPrice);
            },
            createOrder: function createOrder(params) {
              return Game.market.createOrder(params);
            },
            deal: function deal(orderId, amount, targetRoomName) {
              return Game.market.deal(orderId, amount, targetRoomName);
            },
            extendOrder: function extendOrder(orderId, addAmount) {
              return Game.market.extendOrder(orderId, addAmount);
            },
            getAllOrders: function getAllOrders(filter) {
              return Game.market.getAllOrders(filter);
            },
            getHistory: function getHistory(resource) {
              var result = Game.market.getHistory(resource);
              return Array.isArray(result) ? result : [];
            },
            getOrderById: function getOrderById(id) {
              return Game.market.getOrderById(id);
            }
          },
          cpu: {
            getHeapStatistics: function getHeapStatistics() {
              return Game.cpu.getHeapStatistics && Game.cpu.getHeapStatistics();
            },
            getUsed: function getUsed() {
              return Game.cpu.getUsed();
            },
            halt: function halt() {
              return Game.cpu.halt && Game.cpu.halt();
            },
            setShardLimits: function setShardLimits(limits) {
              return Game.cpu.setShardLimits(limits);
            },
            unlock: function unlock() {
              return Game.cpu.unlock();
            },
            generatePixel: function generatePixel() {
              return Game.cpu.generatePixel();
            }
          },
          rawMemory: {
            get: function get() {
              return RawMemory.get();
            },
            set: function set(value) {
              return RawMemory.set(value);
            },
            setActiveSegments: function setActiveSegments(ids) {
              return RawMemory.setActiveSegments(ids);
            },
            setActiveForeignSegment: function setActiveForeignSegment(username, id) {
              return RawMemory.setActiveForeignSegment(username, id);
            },
            setDefaultPublicSegment: function setDefaultPublicSegment(id) {
              return RawMemory.setDefaultPublicSegment(id);
            },
            setPublicSegments: function setPublicSegments(ids) {
              return RawMemory.setPublicSegments(ids);
            }
          },
          visual: {
            line: function line(pos1, pos2, style) {
              return Game.map.visual.line(pos1, pos2, style);
            },
            circle: function circle(pos, style) {
              return Game.map.visual.circle(pos, style);
            },
            rect: function rect(topLeftPos, width, height, style) {
              return Game.map.visual.rect(topLeftPos, width, height, style);
            },
            poly: function poly(points, style) {
              return Game.map.visual.poly(points, style);
            },
            text: function text(_text, pos, style) {
              return Game.map.visual.text(_text, pos, style);
            },
            clear: function clear() {
              return Game.map.visual.clear();
            },
            getSize: function getSize() {
              return Game.map.visual.getSize();
            },
            "export": function _export() {
              return Game.map.visual["export"]();
            },
            "import": function _import(data) {
              return Game.map.visual["import"](data);
            }
          },
          powerCreep: {
            create: PowerCreep.create
          }
        };
        var wrappedPrototypes = this.buildWrappedPrototypes(gameConstructors);
        this.imports['game/prototypes/wrapped'] = _objectSpread2(_objectSpread2({}, wrappedPrototypes), {}, {
          Spawning: this.buildWrappedPrototype(StructureSpawn.Spawning),
          RoomObject: _objectSpread2(_objectSpread2({}, wrappedPrototypes.RoomObject), {}, {
            getStoreCapacity: function getStoreCapacity(thisObj, resourceType) {
              return thisObj.store.getCapacity(resourceType);
            },
            getStoreUsedCapacity: function getStoreUsedCapacity(thisObj, resourceType) {
              return thisObj.store.getUsedCapacity(resourceType);
            },
            getStoreFreeCapacity: function getStoreFreeCapacity(thisObj, resourceType) {
              return thisObj.store.getFreeCapacity(resourceType);
            },
            getStoreContainedResources: function getStoreContainedResources(thisObj) {
              return Object.keys(thisObj.store);
            },
            indexStore: function indexStore(thisObj, resourceType) {
              return thisObj.store[resourceType];
            }
          }),
          CostMatrix: _objectSpread2(_objectSpread2({}, this.buildWrappedPrototype(PathFinder.CostMatrix)), {}, {
            setRect: function setRect(thisObj, minX, minY, maxX, maxY, dataView) {
              var i = 0;
              for (var y = minY; y <= maxY; ++y) {
                for (var x = minX; x <= maxX; ++x) {
                  thisObj.set(x, y, dataView.getUint8(i));
                  ++i;
                }
              }
            }
          }),
          Room: _objectSpread2(_objectSpread2({}, wrappedPrototypes.Room), {}, {
            createFlag: function createFlag(thisObj, x, y, name, color, secondaryColor) {
              var result = thisObj.createFlag(x, y, name, color, secondaryColor);
              if (typeof result === 'string') {
                return {
                  name: result,
                  code: 0
                };
              } else {
                return {
                  code: result
                };
              }
            },
            findFast: function findFast(thisObj, type, outRoomObjectArrayPtr) {
              return _this2.encodeRoomObjectArray(thisObj.find(type), undefined, outRoomObjectArrayPtr);
            },
            lookAtFast: function lookAtFast(thisObj, x, y, outRoomObjectArrayPtr) {
              return _this2.encodeRoomObjectArray(thisObj.lookAt(x, y), undefined, outRoomObjectArrayPtr);
            },
            lookAtAreaFast: function lookAtAreaFast(thisObj, top, left, bottom, right, outRoomObjectArrayPtr) {
              return _this2.encodeRoomObjectArray(thisObj.lookAtArea(top, left, bottom, right, true), undefined, outRoomObjectArrayPtr);
            },
            lookForAtFast: function lookForAtFast(thisObj, type, x, y, outRoomObjectArrayPtr) {
              return _this2.encodeRoomObjectArray(thisObj.lookForAt(type, x, y), undefined, outRoomObjectArrayPtr);
            },
            lookForAtAreaFast: function lookForAtAreaFast(thisObj, type, top, left, bottom, right, outRoomObjectArrayPtr) {
              return _this2.encodeRoomObjectArray(thisObj.lookForAtArea(type, top, left, bottom, right, true), type, outRoomObjectArrayPtr);
            }
          }),
          Creep: _objectSpread2(_objectSpread2({}, wrappedPrototypes.Creep), {}, {
            getEncodedBody: function getEncodedBody(thisObj, outPtr) {
              return _this2.encodeCreepBody(thisObj.body, outPtr);
            }
          }),
          PathFinder: _objectSpread2(_objectSpread2({}, PathFinder), {}, {
            search: function search(origin, goal, opts) {
              return PathFinder.search(origin, goal, opts);
            },
            getRoomCallbackObject: function getRoomCallbackObject() {
              return _this2.roomCallback.bind(_this2);
            },
            getCostCallbackObject: function getCostCallbackObject() {
              return _this2.costCallback.bind(_this2);
            }
          }),
          RoomTerrain: {
            get: function get(thisObj, x, y) {
              return thisObj.get(x, y);
            },
            getRawBuffer: function getRawBuffer(thisObj, dataView) {
              var rawBuffer = thisObj.getRawBuffer();
              if (rawBuffer.length !== 2500) {
                throw new Error("RoomTerrain.getRawBuffer returned a non-2500-length array (".concat(rawBuffer.length, ")"));
              }
              _this2._memory.enterConstrainedRange(dataView.byteOffset, dataView.byteLength, 2 /* MemoryArea.Heap */);
              try {
                _this2._memory.writeBytes(dataView, rawBuffer);
              } finally {
                _this2._memory.exitConstrainedRange();
              }
            }
          }
        });
      }
    }, {
      key: "impRenewObject",
      value: function impRenewObject(jsHandle) {
        var oldObject = this._interop.objects.getObjectByHandle(jsHandle);
        if (oldObject == null) {
          return 1;
        } // clr tracked object not found (clr object disposed?)
        if (oldObject instanceof Room) {
          var newRoom = Game.rooms[oldObject.name];
          if (newRoom == null) {
            return 3;
          } // no longer exists (lost visibilty)
          this._interop.objects.replaceObject(jsHandle, newRoom);
          return 0; // success
        }
        if (oldObject instanceof Flag) {
          var newFlag = Game.flags[oldObject.name];
          if (newFlag == null) {
            return 3;
          } // no longer exists (removed or lost visibilty)
          this._interop.objects.replaceObject(jsHandle, newFlag);
          return 0; // success
        }
        var id = oldObject.id;
        if (id == null) {
          return 2;
        } // unrenewable (not a room object, e.g. unrelated js object)
        var newRoomObject = Game.getObjectById(id);
        if (newRoomObject == null) {
          return 3;
        } // no longer exists (destroyed or lost visibilty)
        this._interop.objects.replaceObject(jsHandle, newRoomObject);
        return 0;
      }
    }, {
      key: "impBatchRenewObjects",
      value: function impBatchRenewObjects(jsHandleListPtr, count) {
        this._memory.flush();
        try {
          this._memory.enterConstrainedRange(jsHandleListPtr, count * 4, 2 /* MemoryArea.Heap */);
          var numSuccess = 0;
          for (var _i4 = 0; _i4 < count; ++_i4) {
            if (this.impRenewObject(this._memory.readI32(jsHandleListPtr)) === 0) {
              ++numSuccess;
            } else {
              this._memory.writeI32(jsHandleListPtr, -1);
            }
            jsHandleListPtr += 4;
          }
          return numSuccess;
        } finally {
          this._memory.exitConstrainedRange();
        }
      }
    }, {
      key: "impFetchObjectRoomPosition",
      value: function impFetchObjectRoomPosition(jsHandle) {
        var roomObject = this._interop.objects.getObjectByHandle(jsHandle);
        var pos = roomObject.pos;
        if (pos == null) {
          return 0;
        }
        return pos.__packedPos;
      }
    }, {
      key: "impBatchFetchObjectRoomPositions",
      value: function impBatchFetchObjectRoomPositions(jsHandleListPtr, count, outRoomPosListPtr) {
        this._memory.flush();
        for (var _i5 = 0; _i5 < count; ++_i5) {
          this._memory.writeI32(outRoomPosListPtr, this.impFetchObjectRoomPosition(this._memory.readI32(jsHandleListPtr)));
          jsHandleListPtr += 4;
          outRoomPosListPtr += 4;
        }
      }
    }, {
      key: "impGetObjectById",
      value: function impGetObjectById(objectIdPtr) {
        this._memory.flush();
        var id = '';
        for (var _i6 = 0; _i6 < 24; ++_i6) {
          var code = this._memory.readU8(objectIdPtr + _i6);
          if (code === 0) {
            break;
          }
          id += String.fromCharCode(code);
        }
        var obj = Game.getObjectById(id);
        if (obj == null) {
          //this.log(`js_get_object_by_id: failed to retrieve '${id}'`);
          return -1;
        }
        return this._interop.objects.getOrAssignObjectHandle(obj);
      }
    }, {
      key: "impGetObjectId",
      value: function impGetObjectId(jsHandle, outRawObjectIdPtr) {
        var obj = this._interop.objects.getObjectByHandle(jsHandle);
        if (obj == null) {
          return 0;
        }
        var id = obj.id;
        if (typeof id !== 'string') {
          return 0;
        }
        this._memory.flush();
        try {
          this._memory.enterConstrainedRange(outRawObjectIdPtr, 24, 1 /* MemoryArea.Stack */);
          this.copyRawObjectId(id, outRawObjectIdPtr);
          return id.length;
        } finally {
          this._memory.exitConstrainedRange();
        }
      }
    }, {
      key: "copyRawObjectId",
      value: function copyRawObjectId(id, outPtr) {
        if (id) {
          if (id.length > 24) {
            this.log("copyRawObjectId: unexpected id length of ".concat(id.length, " ('").concat(id, "'), only 24 characters were copied"));
          }
          var l = Math.min(24, id.length);
          for (var j = 0; j < l; ++j) {
            this._memory.writeU8(outPtr + j, id.charCodeAt(j));
          }
          for (var _j = l; _j < 24; ++_j) {
            this._memory.writeU8(outPtr + _j, 0);
          }
        } else {
          for (var _j2 = 0; _j2 < 6; ++_j2) {
            this._memory.writeI32(outPtr + _j2 * 4, 0);
          }
        }
      }
    }, {
      key: "encodeRoomObjectArray",
      value: function encodeRoomObjectArray(arr, key, outRoomObjectArrayPtr) {
        var objList = [];
        var _iterator = _createForOfIteratorHelper(arr),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var _obj = _step.value;
            if (key) {
              _obj = _obj[key];
            }
            if (!(_obj instanceof RoomObject) && _obj.type) {
              _obj = _obj[_obj.type];
            }
            if (!(_obj instanceof RoomObject)) {
              continue;
            }
            objList.push(_obj);
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
        if (objList.length === 0) {
          return 0;
        }
        var ptr = this._memory.allocateTransient(objList.length * 8, 4);
        try {
          this._memory.enterConstrainedRange(outRoomObjectArrayPtr, 4, 1 /* MemoryArea.Stack */);
          this._memory.writeI32(outRoomObjectArrayPtr, ptr);
        } finally {
          this._memory.exitConstrainedRange();
        }
        try {
          this._memory.enterConstrainedRange(ptr, objList.length * 8, 3 /* MemoryArea.TransientPage */);
          for (var _i7 = 0, _objList = objList; _i7 < _objList.length; _i7++) {
            var obj = _objList[_i7];
            this._memory.writeI32(ptr, Object.getPrototypeOf(obj).constructor.__dotnet_typeId || 0);
            ptr += 4;
            this._memory.writeI32(ptr, this._interop.objects.getOrAssignObjectHandle(obj));
            ptr += 4;
          }
          return objList.length;
        } finally {
          this._memory.exitConstrainedRange();
        }
      }
    }, {
      key: "encodeCreepBody",
      value: function encodeCreepBody(body, outPtr) {
        try {
          this._memory.enterConstrainedRange(outPtr, 50 * 4, 1 /* MemoryArea.Stack */);
          for (var _i8 = 0; _i8 < Math.min(body.length, 50); ++_i8) {
            var _body$_i = body[_i8],
              type = _body$_i.type,
              hits = _body$_i.hits,
              boost = _body$_i.boost;
            // Encode each body part to a 32 bit int as 4 bytes
            // unused: b3
            // type: 0-8 (4 bits 0-15) b2
            // hits: 0-100 (7 bits 0-127) b1
            // boost: null or 0-85 (7 bits 0-127, 127 means null) b0
            var encodedBodyPart = 0;
            encodedBodyPart |= BODYPART_TO_ENUM_MAP[type] << 16;
            encodedBodyPart |= hits << 8;
            encodedBodyPart |= boost == null ? 127 : RESOURCE_TO_ENUM_MAP[boost];
            this._memory.writeI32(outPtr, encodedBodyPart);
            outPtr += 4;
          }
          return body.length;
        } finally {
          this._memory.exitConstrainedRange();
        }
      }
    }, {
      key: "buildWrappedPrototypes",
      value: function buildWrappedPrototypes(prototypes) {
        var wrappedPrototypes = {};
        for (var prototypeName in prototypes) {
          wrappedPrototypes[prototypeName] = this.buildWrappedPrototype(prototypes[prototypeName]);
        }
        return wrappedPrototypes;
      }
    }, {
      key: "buildWrappedPrototype",
      value: function buildWrappedPrototype(constructor) {
        /** @type {Record<string, Function>} */
        var wrappedPrototype = {};
        var prototype = constructor.prototype;
        var keys = Object.getOwnPropertyNames(prototype);
        var _iterator2 = _createForOfIteratorHelper(keys),
          _step2;
        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var _Object$getOwnPropert;
            var key = _step2.value;
            if (key === 'constructor') {
              continue;
            }
            var value = (_Object$getOwnPropert = Object.getOwnPropertyDescriptor(prototype, key)) === null || _Object$getOwnPropert === void 0 ? void 0 : _Object$getOwnPropert.value;
            if (typeof value !== 'function') {
              continue;
            }
            wrappedPrototype[key] = new Function("thisObj", "...args", "return thisObj[".concat(JSON.stringify(key), "](...args);"));
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
        return wrappedPrototype;
      }
    }, {
      key: "parseRoomName",
      value: function parseRoomName(roomName, outCoord) {
        var xx = parseInt(roomName.substr(1), 10);
        var verticalPos = 2;
        if (xx >= 100) {
          verticalPos = 4;
        } else if (xx >= 10) {
          verticalPos = 3;
        }
        var yy = parseInt(roomName.substr(verticalPos + 1), 10);
        var horizontalDir = roomName.charAt(0);
        var verticalDir = roomName.charAt(verticalPos);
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
    }, {
      key: "roomCallback",
      value: function roomCallback(roomName) {
        var roomCoord = this.parseRoomName(roomName, TEMP_ROOM_COORD_A);
        var result = this._invoke_room_callback(roomCoord[0], roomCoord[1]);
        if (result < 0) {
          return false;
        }
        if (result === 0) {
          return undefined;
        }
        return this._interop.objects.getObjectByHandle(result);
      }
    }, {
      key: "costCallback",
      value: function costCallback(roomName, costMatrix) {
        var roomCoord = this.parseRoomName(roomName, TEMP_ROOM_COORD_A);
        var result = this._invoke_cost_callback(roomCoord[0], roomCoord[1], this._interop.objects.getOrAssignObjectHandle(costMatrix));
        if (result === 0) {
          return undefined;
        }
        return this._interop.objects.getObjectByHandle(result);
      }
    }, {
      key: "routeCallback",
      value: function routeCallback(roomName, fromRoomName) {
        var roomCoord = this.parseRoomName(roomName, TEMP_ROOM_COORD_A);
        var fromRoomCoord = this.parseRoomName(fromRoomName, TEMP_ROOM_COORD_B);
        return this._invoke_route_callback(roomCoord[0], roomCoord[1], fromRoomCoord[0], fromRoomCoord[1]);
      }
    }, {
      key: "accountClrTrackedObjects",
      value: function accountClrTrackedObjects() {
        var counts = {};
        var totalCount = 0;
        this._interop.objects.visitTrackedObjects(function (x) {
          var _counts$name;
          var name;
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
          } else if (x instanceof global.Store) {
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
            if (_typeof(x) === 'object' && x != null) {
              var keys = Object.keys(x);
              name = "unknown(".concat(keys.join(','), ")");
            } else {
              name = 'unknown';
            }
          }
          counts[name] = ((_counts$name = counts[name]) !== null && _counts$name !== void 0 ? _counts$name : 0) + 1;
          ++totalCount;
        });
        var lines = ["total: ".concat(totalCount)];
        for (var name in counts) {
          lines.push("".concat(name, ": ").concat(counts[name]));
        }
        this.log(lines.join('<br />'));
      }
    }]);
    return WorldBindings;
  }(BaseBindings);

  var NoopBindings = /*#__PURE__*/function (_BaseBindings) {
    _inherits(NoopBindings, _BaseBindings);
    var _super = _createSuper(NoopBindings);
    function NoopBindings() {
      _classCallCheck(this, NoopBindings);
      return _super.apply(this, arguments);
    }
    return _createClass(NoopBindings);
  }(BaseBindings);

  // Note: when compiling for arena, this import is replaced with the actual arena bindings instead

  var bindingsTable = {
    "arena": NoopBindings,
    "world": WorldBindings,
    "test": NoopBindings
  };
  function getBindings(env, logFunc, interop) {
    var bindingsCtor = bindingsTable[env];
    if (!bindingsCtor) {
      return undefined;
    }
    return new bindingsCtor(logFunc, interop);
  }

  /**
   * BSD License
   *
   * For Zstandard software
   *
   * Copyright (c) 2016-present, Yann Collet, Facebook, Inc. All rights reserved.
   *
   * Redistribution and use in source and binary forms, with or without modification,
   * are permitted provided that the following conditions are met:
   *
   *  * Redistributions of source code must retain the above copyright notice, this
   *    list of conditions and the following disclaimer.
   *
   *  * Redistributions in binary form must reproduce the above copyright notice,
   *    this list of conditions and the following disclaimer in the documentation
   *    and/or other materials provided with the distribution.
   *
   *  * Neither the name Facebook nor the names of its contributors may be used to
   *    endorse or promote products derived from this software without specific
   *    prior written permission.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
   * ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
   * WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
   * DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR
   * ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
   * (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
   * LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON
   * ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
   * (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
   * SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
   */
  // wasm:begin
  var wasm = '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AikACDcACCAHIDo3AAAgEUEZSA0BIARBGGohBANAIAIpABAhOiAEIAIpABg3AAggBCA6NwAAIAIpACAhOiAEIAIpACg3ABggBCA6NwAQIAJBIGohAiAEQSBqIgQgCkkNAAsMAQsCQAJAIAUoAswCIhEgBUHgAWogJUEHcUEMbGoiDygCACICaiIHIBxLDQAgCSAPKAIEIgogAmoiBmogG0sNACAGQSBqIBQgCWtNDQELIAUgDygCCDYCoAEgBSAPKQIANwOYASAJIBQgBUGYAWogBUHMAmogHCALIBcgIhAgIQYMAQsgAiAJaiEEIA8oAgghFSARKQAAITogCSARKQAINwAIIAkgOjcAAAJAIAJBEUkNACARKQAQITogCSARKQAYNwAYIAkgOjcAECACQRBrQRFIDQAgEUEQaiECIAlBIGohEgNAIAIpABAhOiASIAIpABg3AAggEiA6NwAAIAIpACAhOiASIAIpACg3ABggEiA6NwAQIAJBIGohAiASQSBqIhIgBEkNAAsLIAQgFWshAiAFIAc2AswCIAQgC2sgFUkEQCAVIAQgF2tLDQwgIiAiIAIgC2siD2oiByAKak8EQCAKRQ0CIAQgByAK/AoAAAwCC0EAIA9rIgIEQCAEIAcgAvwKAAALIAogD2ohCiAEIA9rIQQgCyECCyAVQRBPBEAgAikAACE6IAQgAikACDcACCAEIDo3AAAgCkERSA0BIAQgCmohByAEQRBqIQQDQCACKQAQITogBCACKQAYNwAIIAQgOjcAACACKQAgITogBCACKQAoNwAYIAQgOjcAECACQSBqIQIgBEEgaiIEIAdJDQALDAELAkAgFUEHTQRAIAQgAi0AADoAACAEIAItAAE6AAEgBCACLQACOgACIAQgAi0AAzoAAyAEIAIgFUECdCIHQeAaaigCAGoiAigAADYABCACIAdBgBtqKAIAayECDAELIAQgAikAADcAAAsgCkEJSQ0AIAQgCmohDyAEQQhqIgcgAkEIaiICa0EPTARAA0AgByACKQAANwAAIAJBCGohAiAHQQhqIgcgD0kNAAwCCwALIAIpAAAhOiAHIAIpAAg3AAggByA6NwAAIApBGUgNACAEQRhqIQQDQCACKQAQITogBCACKQAYNwAIIAQgOjcAACACKQAgITogBCACKQAoNwAYIAQgOjcAECACQSBqIQIgBEEgaiIEIA9JDQALCyAGQYh/SwRAIAYhAwwLCyAFQeABaiAlQQdxQQxsaiICIA02AgggAiAMNgIEIAIgEDYCAAsgBiAJaiEJICVBAWohJSAQIC1qIAxqIS0MAQsLIAUoArABIAUoArQBRw0HIAUoAqwBQSBHDQcgDiAoayEQA0ACQCAOIBBMBEBBACECA0AgAkEDRg0CIDIgAkECdCIDaiADICZqKAIANgIAIAJBAWohAgwACwALIAVB4AFqIBBBB3FBDGxqIQoCfwJAIAgoAoTsAUECRgRAIAUoAswCIg8gCigCACIEaiIHIAgoAoDsASICSwRAIAIgD0cEQCACIA9rIgIgFCAJa0sNCyAJIA8gAhAfIAogBCACayIENgIAIAIgCWohCQsgBSAWNgLMAiAIQQA2AoTsAQJAAkACQCAEQYCABEoNACAJIAooAgQiDSAEaiIGaiAbSw0AIAZBIGogFCAJa00NAQsgBSAKKAIINgJQIAUgCikCADcDSCAJIBQgBUHIAGogBUHMAmogGSALIBcgIhAgIQYMAQsgBCAWaiEHIAQgCWohDCAKKAIIIQogFikAACE6IAkgFikACDcACCAJIDo3AAACQCAEQRFJDQAgHikAACE6IAkgHikACDcAGCAJIDo3ABAgBEEQa0ERSA0AIAlBIGohAiAeIQQDQCAEKQAQITogAiAEKQAYNwAIIAIgOjcAACAEKQAgITogAiAEKQAoNwAYIAIgOjcAECAEQSBqIQQgAkEgaiICIAxJDQALCyAMIAprIQIgBSAHNgLMAiAMIAtrIApJBEAgCiAMIBdrSw0PICIgIiACIAtrIgdqIgQgDWpPBEAgDUUNAiAMIAQgDfwKAAAMAgtBACAHayICBEAgDCAEIAL8CgAACyAHIA1qIQ0gDCAHayEMIAshAgsgCkEQTwRAIAIpAAAhOiAMIAIpAAg3AAggDCA6NwAAIA1BEUgNASAMIA1qIQcgDEEQaiEEA0AgAikAECE6IAQgAikAGDcACCAEIDo3AAAgAikAICE6IAQgAikAKDcAGCAEIDo3ABAgAkEgaiECIARBIGoiBCAHSQ0ACwwBCwJAIApBB00EQCAMIAItAAA6AAAgDCACLQABOgABIAwgAi0AAjoAAiAMIAItAAM6AAMgDCACIApBAnQiBEHgGmooAgBqIgIoAAA2AAQgAiAEQYAbaigCAGshAgwBCyAMIAIpAAA3AAALIA1BCUkNACAMIA1qIQcgDEEIaiIEIAJBCGoiAmtBD0wEQANAIAQgAikAADcAACACQQhqIQIgBEEIaiIEIAdJDQAMAgsACyACKQAAITogBCACKQAINwAIIAQgOjcAACANQRlIDQAgDEEYaiEEA0AgAikAECE6IAQgAikAGDcACCAEIDo3AAAgAikAICE6IAQgAikAKDcAGCAEIDo3ABAgAkEgaiECIARBIGoiBCAHSQ0ACwsgBkGJf08EQCAGIQMMDgsgGSEcIAYgCWoMAwsgB0EgayECAkACQCAHIBxLDQAgCSAKKAIEIhIgBGoiDGogAksNACAMQSBqIBQgCWtNDQELIAUgCigCCDYCYCAFIAopAgA3A1ggCSAUIAIgBUHYAGogBUHMAmogHCALIBcgIhAhIQwMAgsgBCAJaiEGIAooAgghCiAPKQAAITogCSAPKQAINwAIIAkgOjcAAAJAIARBEUkNACAPKQAQITogCSAPKQAYNwAYIAkgOjcAECAEQRBrQRFIDQAgD0EQaiECIAlBIGohBANAIAIpABAhOiAEIAIpABg3AAggBCA6NwAAIAIpACAhOiAEIAIpACg3ABggBCA6NwAQIAJBIGohAiAEQSBqIgQgBkkNAAsLIAYgCmshAiAFIAc2AswCIAYgC2sgCkkEQCAKIAYgF2tLDQ0gIiAiIAIgC2siB2oiBCASak8EQCASRQ0DIAYgBCAS/AoAAAwDC0EAIAdrIgIEQCAGIAQgAvwKAAALIAcgEmohEiAGIAdrIQYgCyECCyAKQRBPBEAgAikAACE6IAYgAikACDcACCAGIDo3AAAgEkERSA0CIAYgEmohByAGQRBqIQQDQCACKQAQITogBCACKQAYNwAIIAQgOjcAACACKQAgITogBCACKQAoNwAYIAQgOjcAECACQSBqIQIgBEEgaiIEIAdJDQALDAILAkAgCkEHTQRAIAYgAi0AADoAACAGIAItAAE6AAEgBiACLQACOgACIAYgAi0AAzoAAyAGIAIgCkECdCIEQeAaaigCAGoiAigAADYABCACIARBgBtqKAIAayECDAELIAYgAikAADcAAAsgEkEJSQ0BIAYgEmohByAGQQhqIgQgAkEIaiICa0EPTARAA0AgBCACKQAANwAAIAJBCGohAiAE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';
  var module;
  var instance;
  var heap;
  var IMPORT_OBJECT = {
    env: {
      emscripten_notify_memory_growth: function emscripten_notify_memory_growth(_) {
        heap = new Uint8Array(instance.exports.memory.buffer);
      }
    }
  };
  function decompress(array, uncompressedSize) {
    // Compile WASM.
    if (!module) {
      if (Uint8Array.fromBase64) {
        module = new WebAssembly.Module(Uint8Array.fromBase64(wasm));
      } else {
        var bytes = new Uint8Array(54394);
        base64Decode(wasm, bytes);
        module = new WebAssembly.Module(bytes);
      }
    }
    if (!instance) {
      instance = new WebAssembly.Instance(module, IMPORT_OBJECT);
      IMPORT_OBJECT.env.emscripten_notify_memory_growth(0); // initialize heap.
    }
    if (!heap) {
      throw new Error('failed to initialize zstddec heap');
    }
    // Write compressed data into WASM memory.
    var compressedSize = array.byteLength;
    var compressedPtr = instance.exports.malloc(compressedSize);
    heap.set(array, compressedPtr);
    // Decompress into WASM memory.
    uncompressedSize = uncompressedSize || Number(instance.exports.ZSTD_findDecompressedSize(compressedPtr, compressedSize));
    var uncompressedPtr = instance.exports.malloc(uncompressedSize);
    var actualSize = instance.exports.ZSTD_decompress(uncompressedPtr, uncompressedSize, compressedPtr, compressedSize);
    // Read decompressed data and free WASM memory.
    var dec = heap.slice(uncompressedPtr, uncompressedPtr + actualSize);
    instance.exports.free(compressedPtr);
    instance.exports.free(uncompressedPtr);
    return dec;
  }

  var utf8Encoder = new TextEncoder();
  var utf8Decoder = new TextDecoder();
  var Stdio = /*#__PURE__*/function () {
    function Stdio(outFunc) {
      _classCallCheck(this, Stdio);
      _defineProperty(this, "_outFunc", void 0);
      _defineProperty(this, "buffer", void 0);
      this._outFunc = outFunc;
    }
    _createClass(Stdio, [{
      key: "write",
      value: function write(memory, buf, buf_len) {
        var buffer = memory.getArrayView(buf, buf_len);
        this.addTextToBuffer(utf8Decoder.decode(buffer));
      }
    }, {
      key: "addTextToBuffer",
      value: function addTextToBuffer(text) {
        if (!this.buffer) {
          this.buffer = text;
        } else {
          this.buffer += text;
        }
        var newlineIdx;
        while ((newlineIdx = this.buffer.indexOf('\n')) >= 0) {
          var _this$buffer;
          var line = this.buffer.substring(0, newlineIdx).trim();
          this._outFunc(line);
          this.buffer = (_this$buffer = this.buffer) === null || _this$buffer === void 0 ? void 0 : _this$buffer.substring(newlineIdx + 1);
        }
      }
    }]);
    return Stdio;
  }();
  var JSTYPE_TO_ENUM = {
    undefined: 0,
    string: 1,
    number: 2,
    bigint: 3,
    "boolean": 4,
    object: 5,
    "function": 6,
    symbol: 7
  };
  function decompressWasm(compressedBytes, originalSize, compression) {
    if (compression === 'zstd') {
      return decompress(compressedBytes, originalSize);
    } else {
      var decompressedBytes = new Uint8Array(originalSize);
      return inflateSync(compressedBytes, {
        out: decompressedBytes
      });
    }
  }
  function decodeWasm(encodedWasm, originalSize, encoding) {
    var bytes;
    if (encoding == 'b64') {
      bytes = new Uint8Array(originalSize);
      base64Decode(encodedWasm, bytes);
    } else {
      bytes = decode(encodedWasm);
    }
    return bytes;
  }
  var EMPTY_ARR = [];
  var Bootloader = /*#__PURE__*/function () {
    function Bootloader(env, profileFn) {
      _classCallCheck(this, Bootloader);
      _defineProperty(this, "_env", void 0);
      _defineProperty(this, "_envArgs", {});
      _defineProperty(this, "_pendingLogs", []);
      _defineProperty(this, "_deferLogsToTick", void 0);
      _defineProperty(this, "_profileFn", void 0);
      _defineProperty(this, "_stdout", void 0);
      _defineProperty(this, "_stderr", void 0);
      _defineProperty(this, "_interop", void 0);
      _defineProperty(this, "_bindings", void 0);
      _defineProperty(this, "_systemImport", void 0);
      _defineProperty(this, "_wasmModule", void 0);
      _defineProperty(this, "_wasmInstance", void 0);
      _defineProperty(this, "_memory", void 0);
      _defineProperty(this, "_compiled", false);
      _defineProperty(this, "_started", false);
      _defineProperty(this, "_monoTime", 0);
      _defineProperty(this, "_monoTickTime", 0);
      _defineProperty(this, "_inTick", false);
      _defineProperty(this, "_profilingEnabled", false);
      this._env = env;
      this._deferLogsToTick = env === 'arena';
      this._profileFn = profileFn;
      this._stdout = new Stdio(this.log.bind(this));
      this._stderr = new Stdio(this.log.bind(this));
      this._interop = new Interop(profileFn);
      this.setImports('__object', {
        hasProperty: function hasProperty(obj, key) {
          return key in obj;
        },
        getTypeOfProperty: function getTypeOfProperty(obj, key) {
          return JSTYPE_TO_ENUM[_typeof(obj[key])];
        },
        getKeys: function getKeys(obj) {
          var _ref;
          return (_ref = obj ? Object.keys(obj) : null) !== null && _ref !== void 0 ? _ref : EMPTY_ARR;
        },
        getProperty: function getProperty(obj, key) {
          return obj[key];
        },
        setProperty: function setProperty(obj, key, value) {
          return obj[key] = value;
        },
        deleteProperty: function deleteProperty(obj, key) {
          return delete obj[key];
        },
        create: function create(proto) {
          return Object.create(proto);
        }
      });
      this._bindings = getBindings(env, this.log.bind(this), this._interop);
      if (this._bindings) {
        for (var moduleName in this._bindings.imports) {
          this.setImports(moduleName, this._bindings.imports[moduleName]);
        }
      }
      this._systemImport = _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty({}, "get-mono-time", this.sys_get_mono_time.bind(this)), "get-wall-time", this.sys_get_wall_time.bind(this)), "write-stderr", this.sys_write_stderr.bind(this)), "write-stdout", this.sys_write_stdout.bind(this)), "get-random-bytes", this.sys_get_random_bytes.bind(this)), "get-env-args", this.sys_get_env_args.bind(this));
    }
    // (import "screeps:screepsdotnet/system-bindings" "get-mono-time" (func (param i32)))
    _createClass(Bootloader, [{
      key: "compiled",
      get: function get() {
        return this._compiled;
      }
    }, {
      key: "started",
      get: function get() {
        return this._started;
      }
    }, {
      key: "profilingEnabled",
      get: function get() {
        return this._profilingEnabled;
      },
      set: function set(value) {
        this._profilingEnabled = value;
      }
    }, {
      key: "exports",
      get: function get() {
        return this._wasmInstance.exports;
      }
    }, {
      key: "envArgs",
      get: function get() {
        return this._envArgs;
      }
    }, {
      key: "sys_get_mono_time",
      value: function sys_get_mono_time(time_ptr /* int64_t* */) {
        var t = Math.max(0, this._profileFn());
        this._monoTime += t - this._monoTickTime;
        this._monoTickTime = t;
        this._memory.flush();
        this._memory.writeU64(time_ptr, BigInt(this._monoTime * 1000 | 0));
      }
      // (import "screeps:screepsdotnet/system-bindings" "get-wall-time" (func (param i32 i32)))
    }, {
      key: "sys_get_wall_time",
      value: function sys_get_wall_time(seconds_ptr /* uint64_t* */, nanoseconds_ptr /* uint32_t* */) {
        var ms = new Date().getTime();
        this._memory.flush();
        this._memory.writeU64(seconds_ptr, BigInt(ms / 1000 | 0));
        this._memory.writeU32(nanoseconds_ptr, ms * 1000000 % 1000000 | 0);
      }
      // (import "screeps:screepsdotnet/system-bindings" "write-stderr" (func (param i32 i32)))
    }, {
      key: "sys_write_stderr",
      value: function sys_write_stderr(buf, buf_len) {
        this._memory.flush();
        this._stderr.write(this._memory, buf, buf_len);
      }
      // (import "screeps:screepsdotnet/system-bindings" "write-stdout" (func (param i32 i32)))
    }, {
      key: "sys_write_stdout",
      value: function sys_write_stdout(buf, buf_len) {
        this._memory.flush();
        this._stdout.write(this._memory, buf, buf_len);
      }
      // (import "screeps:screepsdotnet/system-bindings" "get-random-bytes" (func (param i32 i32)))
    }, {
      key: "sys_get_random_bytes",
      value: function sys_get_random_bytes(buf, buf_len) {
        this._memory.flush();
        try {
          this._memory.enterConstrainedRange(buf, buf_len, 2 /* MemoryArea.Heap */);
          var ptr = buf;
          var remaining = buf_len;
          while (remaining >= 4) {
            this._memory.writeU32(ptr, Math.random() * 0xffffffff | 0);
            ptr += 4;
            remaining -= 4;
          }
          while (remaining >= 2) {
            this._memory.writeU16(ptr, Math.random() * 0xffff | 0);
            ptr += 2;
            remaining -= 2;
          }
          while (remaining >= 1) {
            this._memory.writeU8(ptr, Math.random() * 0xff | 0);
            ptr += 1;
            remaining -= 1;
          }
        } finally {
          this._memory.exitConstrainedRange();
        }
      }
      // (import "screeps:screepsdotnet/system-bindings" "get-env-args" (func (param i32)))
    }, {
      key: "sys_get_env_args",
      value: function sys_get_env_args(outListPtr) {
        this._memory.flush();
        try {
          this._memory.enterConstrainedRange(outListPtr, 8, 1 /* MemoryArea.Stack */);
          var tuples = Object.entries(this._envArgs);
          if (tuples.length === 0) {
            this._memory.writeU32(outListPtr, 0);
            this._memory.writeU32(outListPtr + 4, 0);
            return;
          }
          var strings = [];
          for (var _i = 0, _tuples = tuples; _i < _tuples.length; _i++) {
            var _tuples$_i = _slicedToArray(_tuples[_i], 2),
              key = _tuples$_i[0],
              value = _tuples$_i[1];
            // Allocate key
            if (key.length > 0) {
              var bytes = utf8Encoder.encode(key);
              var ptr = this._wasmInstance.exports.malloc(bytes.length);
              this._memory.flush();
              try {
                this._memory.enterConstrainedRange(ptr, bytes.length, 2 /* MemoryArea.Heap */);
                this._memory.writeBytes(ptr, bytes);
              } finally {
                this._memory.exitConstrainedRange();
              }
              strings.push([ptr, bytes.length]);
            } else {
              strings.push([0, 0]);
            }
            // Allocate value
            if (value.length > 0) {
              var _bytes = utf8Encoder.encode(value);
              var _ptr = this._wasmInstance.exports.malloc(_bytes.length);
              this._memory.flush();
              try {
                this._memory.enterConstrainedRange(_ptr, _bytes.length, 2 /* MemoryArea.Heap */);
                this._memory.writeBytes(_ptr, _bytes);
              } finally {
                this._memory.exitConstrainedRange();
              }
              strings.push([_ptr, _bytes.length]);
            } else {
              strings.push([0, 0]);
            }
          }
          var listPtr = this._wasmInstance.exports.malloc(tuples.length * 16);
          try {
            this._memory.enterConstrainedRange(listPtr, tuples.length * 16, 2 /* MemoryArea.Heap */);
            var listHead = listPtr;
            for (var _i2 = 0, _strings = strings; _i2 < _strings.length; _i2++) {
              var _strings$_i = _slicedToArray(_strings[_i2], 2),
                strPtr = _strings$_i[0],
                strSz = _strings$_i[1];
              this._memory.writeU32(listHead, strPtr);
              this._memory.writeU32(listHead + 4, strSz);
              listHead += 8;
            }
          } finally {
            this._memory.exitConstrainedRange();
          }
          this._memory.writeU32(outListPtr, listPtr);
          this._memory.writeU32(outListPtr + 4, tuples.length);
        } finally {
          this._memory.exitConstrainedRange();
        }
      }
    }, {
      key: "setImports",
      value: function setImports(moduleName, importTable) {
        this._interop.setImports(moduleName, importTable);
      }
    }, {
      key: "log",
      value: function log(text) {
        if (!this._deferLogsToTick || this._inTick) {
          this.dispatchLog(text);
          return;
        }
        this._pendingLogs.push(text);
      }
    }, {
      key: "dispatchLog",
      value: function dispatchLog(text) {
        console.log("DOTNET: ".concat(text));
      }
    }, {
      key: "compile",
      value: function compile(wasmBytes) {
        if (this._compiled) {
          return;
        }
        // Compile wasm module
        if (this._wasmModule) {
          this.log("Reusing wasm module from previous attempt...");
        } else {
          var t0 = this._profileFn();
          this._wasmModule = new WebAssembly.Module(wasmBytes);
          var t1 = this._profileFn();
          this.log("Compiled wasm module in ".concat(t1 - t0, " ms"));
        }
        // Instantiate wasm module
        if (this._wasmInstance) {
          this.log("Reusing wasm instance from previous attempt...");
        } else {
          var _t = this._profileFn();
          this._wasmInstance = new WebAssembly.Instance(this._wasmModule, this.getWasmImports());
          var _t2 = this._profileFn();
          this.log("Instantiated wasm module in ".concat(_t2 - _t, " ms"));
        }
        // Wire things up
        this._memory = new WasmMemoryManager(this._wasmInstance.exports);
        this._interop.memory = this._memory;
        this._compiled = true;
      }
    }, {
      key: "start",
      value: function start(customInitExportNames) {
        var _this$_bindings;
        if (!this._wasmInstance || !this._compiled || this._started || !this._memory) {
          return;
        }
        // Run WASM entrypoint
        try {
          var t0 = this._profileFn();
          this._wasmInstance.exports._initialize();
          var t1 = this._profileFn();
          this.log("Started in ".concat(t1 - t0, " ms"));
        } catch (err) {
          if (err instanceof Error) {
            var _err$stack;
            this.log((_err$stack = err.stack) !== null && _err$stack !== void 0 ? _err$stack : "".concat(err));
          } else {
            this.log("".concat(err));
          }
        }
        // Run bindings init
        (_this$_bindings = this._bindings) === null || _this$_bindings === void 0 || _this$_bindings.init(this._wasmInstance.exports, this._memory);
        // Run usercode init
        {
          var _t3 = this._profileFn();
          if (customInitExportNames) {
            var _iterator = _createForOfIteratorHelper(customInitExportNames),
              _step;
            try {
              for (_iterator.s(); !(_step = _iterator.n()).done;) {
                var exportName = _step.value;
                this._wasmInstance.exports[exportName]();
              }
            } catch (err) {
              _iterator.e(err);
            } finally {
              _iterator.f();
            }
          }
          this._wasmInstance.exports['screeps:screepsdotnet/botapi#init']();
          var _t4 = this._profileFn();
          if (this._profilingEnabled) {
            this.log("Init in ".concat(((_t4 - _t3) * 100 | 0) / 100, " ms (").concat(this._interop.buildProfilerString(), ")"));
          }
        }
        this._started = true;
      }
    }, {
      key: "loop",
      value: function loop() {
        var _this$_bindings2;
        if (!this._wasmInstance || !this._started) {
          return;
        }
        // Reset local monotonic clock
        this._monoTickTime = 0;
        // Run bindings loop
        this._interop.loop();
        (_this$_bindings2 = this._bindings) === null || _this$_bindings2 === void 0 || _this$_bindings2.loop();
        // Dispatch log messages
        this._inTick = true;
        this.dispatchPendingLogs();
        // Run usercode loop
        {
          var t0 = this._profileFn();
          this._wasmInstance.exports['screeps:screepsdotnet/botapi#loop']();
          var t1 = this._profileFn();
          if (this._profilingEnabled) {
            this.log("Loop in ".concat(((t1 - t0) * 100 | 0) / 100, " ms (").concat(this._interop.buildProfilerString(), ")"));
          }
        }
      }
    }, {
      key: "getWasmImports",
      value: function getWasmImports() {
        var imports = _defineProperty(_defineProperty({}, 'screeps:screepsdotnet/js-bindings', _objectSpread2({}, this._interop.interopImport)), 'screeps:screepsdotnet/system-bindings', _objectSpread2({}, this._systemImport));
        if (this._env === 'world' || this._env === 'test') {
          var _this$_bindings3;
          imports['screeps:screepsdotnet/world-bindings'] = _objectSpread2({}, (_this$_bindings3 = this._bindings) === null || _this$_bindings3 === void 0 ? void 0 : _this$_bindings3.bindingsImport);
        } else if (this._env === 'arena') {
          var _this$_bindings4;
          imports['screeps:screepsdotnet/arena-bindings'] = _objectSpread2({}, (_this$_bindings4 = this._bindings) === null || _this$_bindings4 === void 0 ? void 0 : _this$_bindings4.bindingsImport);
        }
        return imports;
      }
    }, {
      key: "dispatchPendingLogs",
      value: function dispatchPendingLogs() {
        for (var i = 0; i < this._pendingLogs.length; ++i) {
          this.dispatchLog(this._pendingLogs[i]);
        }
        this._pendingLogs.length = 0;
      }
    }]);
    return Bootloader;
  }();

  exports.Bootloader = Bootloader;
  exports.decodeWasm = decodeWasm;
  exports.decompressWasm = decompressWasm;

  return exports;

})({});

module.exports = bootloader;
