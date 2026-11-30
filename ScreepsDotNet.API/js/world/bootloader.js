var bootloader = (function (exports) {
  'use strict';

  function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
    return n;
  }
  function _arrayWithHoles(r) {
    if (Array.isArray(r)) return r;
  }
  function _assertThisInitialized(e) {
    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e;
  }
  function _classCallCheck(a, n) {
    if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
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
  function _createForOfIteratorHelper(r, e) {
    var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (!t) {
      if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) {
        t && (r = t);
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
      u = !1;
    return {
      s: function () {
        t = t.call(r);
      },
      n: function () {
        var r = t.next();
        return a = r.done, r;
      },
      e: function (r) {
        u = !0, o = r;
      },
      f: function () {
        try {
          a || null == t.return || t.return();
        } finally {
          if (u) throw o;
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
    if (null != t) {
      var e,
        n,
        i,
        u,
        a = [],
        f = !0,
        o = !1;
      try {
        if (i = (t = t.call(r)).next, 0 === l) {
          if (Object(t) !== t) return;
          f = !1;
        } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
      } catch (r) {
        o = !0, n = r;
      } finally {
        try {
          if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
        } finally {
          if (o) throw n;
        }
      }
      return a;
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
    return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
  }
  function _superPropBase(t, o) {
    for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t)););
    return t;
  }
  function _toPrimitive(t, r) {
    if ("object" != typeof t || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || "default");
      if ("object" != typeof i) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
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
    var n = new u8(e - s);
    n.set(v.subarray(s, e));
    return n;
  };
  // error codes
  var ec = ['unexpected EOF', 'invalid block type', 'invalid length/literal', 'invalid distance', 'stream finished', 'no stream handler',, 'no callback', 'invalid UTF-8 data', 'extra field too long', 'date not in range 1980-2099', 'filename too long', 'stream finishing', 'invalid zip data'
  // determined by unknown compression method
  ];
  var err = function err(ind, msg, nt) {
    var e = new Error(msg || ec[ind]);
    e.code = ind;
    if (Error.captureStackTrace) Error.captureStackTrace(e, err);
    if (!nt) throw e;
    return e;
  };
  // expands raw DEFLATE data
  var inflt = function inflt(dat, st, buf, dict) {
    // source length       dict length
    var sl = dat.length,
      dl = dict ? dict.length : 0;
    if (!sl || st.f && !st.l) return buf || new u8(0);
    // have to estimate size
    var noBuf = !buf || st.i != 2;
    // no state
    var noSt = st.i;
    // Assumes roughly 33% compression ratio average
    if (!buf) buf = new u8(sl * 3);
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
    //  last chunk         bitpos           bytes
    var _final = st.f || 0,
      pos = st.p || 0,
      bt = st.b || 0,
      lm = st.l,
      dm = st.d,
      lbt = st.m,
      dbt = st.n;
    // total bits
    var tbts = sl * 8;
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
            if (noSt) err(0);
            break;
          }
          // ensure size
          if (noBuf) cbuf(bt + l);
          // Copy over uncompressed data
          buf.set(dat.subarray(s, t), bt);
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
          if (noSt) err(0);
          break;
        }
      }
      // Make sure the buffer can hold this + the largest possible addition
      // Maximum chunk size (practically, theoretically infinite) is 2^17
      if (noBuf) cbuf(bt + 131072);
      var lms = (1 << lbt) - 1,
        dms = (1 << dbt) - 1;
      var lpos = pos;
      for (;; lpos = pos) {
        // bits read, code
        var c = lm[bits16(dat, pos) & lms],
          sym = c >> 4;
        pos += c & 15;
        if (pos > tbts) {
          if (noSt) err(0);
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
            if (noSt) err(0);
            break;
          }
          if (noBuf) cbuf(bt + 131072);
          var end = bt + add;
          if (bt < dt) {
            var shift = dl - dt,
              dend = Math.min(dt, end);
            if (shift + bt < 0) err(3);
            for (; bt < dend; ++bt) buf[bt] = dict[shift + bt];
          }
          for (; bt < end; bt += 4) {
            buf[bt] = buf[bt - dt];
            buf[bt + 1] = buf[bt + 1 - dt];
            buf[bt + 2] = buf[bt + 2 - dt];
            buf[bt + 3] = buf[bt + 3 - dt];
          }
          bt = end;
        }
      }
      st.l = lm, st.p = lpos, st.b = bt, st.f = _final;
      if (lm) _final = 1, st.m = lbt, st.d = dm, st.n = dbt;
    } while (!_final);
    return bt == buf.length ? buf : slc(buf, 0, bt);
  };
  // empty
  var et = /*#__PURE__*/new u8(0);
  /**
   * Expands DEFLATE data with no wrapper
   * @param data The data to decompress
   * @param opts The decompression options
   * @returns The decompressed version of the data
   */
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
          var _loop = function _loop() {
              var _Object$getOwnPropert;
              var key = _step2.value;
              if (key === 'constructor') {
                return 0; // continue
              }
              var value = (_Object$getOwnPropert = Object.getOwnPropertyDescriptor(prototype, key)) === null || _Object$getOwnPropert === void 0 ? void 0 : _Object$getOwnPropert.value;
              if (typeof value !== 'function') {
                return 0; // continue
              }
              wrappedPrototype[key] = function (thisObj) {
                for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
                  args[_key2 - 1] = arguments[_key2];
                }
                return value.call.apply(value, [thisObj].concat(args));
              };
            },
            _ret;
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            _ret = _loop();
            if (_ret === 0) continue;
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
  function decompressWasm(compressedBytes, originalSize) {
    var decompressedBytes = new Uint8Array(originalSize);
    return inflateSync(compressedBytes, {
      out: decompressedBytes
    });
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
