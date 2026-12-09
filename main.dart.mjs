// Compiles a dart2wasm-generated main module from `source` which can then
// be instantiated via the `instantiate` method.
//
// `source` needs to be a `Response` object (or promise thereof) e.g. created
// via the `fetch()` JS API.
export async function compileStreaming(source) {
  const builtins = {builtins: ['js-string'], importedStringConstants: ''};
  return new CompiledApp(
      await _compileStreaming(source, builtins), builtins);
}

// Compiles a dart2wasm-generated wasm module from `bytes` which is then
// instantiable via the `instantiate` method.
export async function compile(bytes) {
  const builtins = {builtins: ['js-string'], importedStringConstants: ''};
  return new CompiledApp(await WebAssembly.compile(bytes, builtins), builtins);
}

let _isCompileStreamingSupported;
async function _compileStreaming(source, builtins) {
  _isCompileStreamingSupported ??= WebAssembly.compileStreaming(
    new Response(
      new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,2,23,1,14,119,97,115,109,58,106,115,45,115,116,114,105,110,103,4,99,97,115,116,0,0]),
      {headers: {'Content-Type': 'application/wasm'}},
    ),
    builtins,
  ).then(() => false, (e) => e instanceof WebAssembly.CompileError);
  if (await _isCompileStreamingSupported) {
    return WebAssembly.compileStreaming(source, builtins);
  }
  return WebAssembly.compile(await (await source).arrayBuffer(), builtins);
}

class CompiledApp {
  constructor(module, builtins) {
    this.module = module;
    this.builtins = builtins;
  }

  // The second argument is an options object containing:
  // `loadDeferredModules` is a JS function that takes an array of module names
  //   matching wasm files produced by the dart2wasm compiler. It also takes a
  //   callback that should be invoked for each loaded module with 2 arguments:
  //   (1) the module name, (2) the loaded module in a format supported by
  //   `WebAssembly.compile` or `WebAssembly.compileStreaming`. The callback
  //   returns a Promise that resolves when the module is instantiated.
  //   loadDeferredModules should return a Promise that resolves when all the
  //   modules have been loaded and the callback promises have resolved.
  // `loadDeferredId` is a JS function that takes load ID produced by the
  //   compiler when the `use-load-ids` option is passed. Each load ID maps to
  //   one or more wasm files as specified in the emitted JSON file. It also
  //   takes a callback that should be invoked for each loaded module with 2
  //   arguments: (1) the module name, (2) the loaded module in a format
  //   supported by `WebAssembly.compile` or `WebAssembly.compileStreaming`.
  //   The callback returns a Promise that resolves when the module is
  //   instantiated.
  //   loadDeferredId should return a Promise that resolves when all the
  //   modules have been loaded and the callback promises have resolved.
  async instantiate(additionalImports, {loadDeferredModules, loadDeferredId} = {}) {
    let dartInstance;

    // Prints to the console
    function printToConsole(value) {
      if (typeof dartPrint == "function") {
        dartPrint(value);
        return;
      }
      if (typeof console == "object" && typeof console.log != "undefined") {
        console.log(value);
        return;
      }
      if (typeof print == "function") {
        print(value);
        return;
      }

      throw "Unable to print message: " + value;
    }

    // A special symbol attached to functions that wrap Dart functions.
    const jsWrappedDartFunctionSymbol = Symbol("JSWrappedDartFunction");

    function finalizeWrapper(dartFunction, wrapped) {
      wrapped.dartFunction = dartFunction;
      wrapped[jsWrappedDartFunctionSymbol] = true;
      return wrapped;
    }

    // Imports
    const dart2wasm = {
            AB: x0 => new Int16Array(x0),
      AC: (o, start, length) => new Uint8ClampedArray(o.buffer, o.byteOffset + start, length),
      AD: x0 => x0.clientX,
      AE: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      AF: x0 => x0.touches,
      AG: (x0,x1) => x0.forEach(x1),
      AH: x0 => x0.selectionStart,
      AI: x0 => x0.next(),
      AJ: x0 => x0.height,
      AK: x0 => x0.type,
      AL: x0 => x0.altKey,
      AM: x0 => x0.providerId,
      AN: x0 => x0.signOut(),
      AO: (x0,x1) => { x0.multiple = x1 },
      B: s => printToConsole(s),
      BB: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmI16ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      BC: (o, start, length) => new Uint8Array(o.buffer, o.byteOffset + start, length),
      BD: (x0,x1,x2) => x0.addEventListener(x1,x2),
      BE: (p, s, f) => p.then(s, (e) => f(e, e === undefined)),
      BF: x0 => x0.pressure,
      BG: x0 => x0.name,
      BH: x0 => x0.selectionEnd,
      BI: x0 => x0.current(),
      BJ: x0 => x0.width,
      BK: x0 => x0.response,
      BL: x0 => x0.ctrlKey,
      BM: x0 => x0.message,
      BN: x0 => x0.tenantId,
      BO: (x0,x1) => { x0.draggable = x1 },
      C: Function.prototype.call.bind(Number.prototype.toString),
      CB: x0 => new Uint16Array(x0),
      CC: (o, start, length) => new Int8Array(o.buffer, o.byteOffset + start, length),
      CD: (x0,x1,x2) => x0.setAttribute(x1,x2),
      CE: (o, i) => o[i],
      CF: x0 => x0.tiltY,
      CG: x0 => x0.statusText,
      CH: x0 => x0.value,
      CI: (x0,x1) => new Intl.v8BreakIterator(x0,x1),
      CJ: (x0,x1,x2,x3,x4,x5) => x0.createImageBitmap(x1,x2,x3,x4,x5),
      CK: (x0,x1) => { x0.responseType = x1 },
      CL: x0 => x0.isComposing,
      CM: x0 => x0.code,
      CN: x0 => x0.currentUser,
      CO: (x0,x1) => { x0.type = x1 },
      D: Function.prototype.call.bind(BigInt.prototype.toString),
      DB: x0 => new Int32Array(x0),
      DC: (x0,x1) => x0.querySelector(x1),
      DD: (x0,x1) => x0.closest(x1),
      DE: o => o.length,
      DF: x0 => x0.tiltX,
      DG: x0 => x0.url,
      DH: x0 => x0.selectionDirection,
      DI: x0 => x0.v8BreakIterator,
      DJ: (x0,x1,x2) => x0.createImageBitmap(x1,x2),
      DK: x0 => x0.vendor,
      DL: x0 => x0.code,
      DM: x0 => x0.name,
      DN: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      DO: x0 => x0.extraAssets,
      E: (exn) => {
        let stackString = exn.toString();
        let frames = stackString.split('\n');
        let drop = 4;
        if (frames[0].startsWith('Error')) {
            drop += 1;
        }
        return frames.slice(drop).join('\n');
      },
      EB: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmI32ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      EC: (x0,x1) => x0.item(x1),
      ED: (ms, c) =>
      setTimeout(() => dartInstance.exports.$invokeCallback(c),ms),
      EE: o => {
        if (o === undefined) return 1;
        var type = typeof o;
        if (type === 'boolean') return 2;
        if (type === 'number') return 3;
        if (type === 'string') return 4;
        if (o instanceof Array) return 5;
        if (ArrayBuffer.isView(o)) {
          if (o instanceof Int8Array) return 6;
          if (o instanceof Uint8Array) return 7;
          if (o instanceof Uint8ClampedArray) return 8;
          if (o instanceof Int16Array) return 9;
          if (o instanceof Uint16Array) return 10;
          if (o instanceof Int32Array) return 11;
          if (o instanceof Uint32Array) return 12;
          if (o instanceof Float32Array) return 13;
          if (o instanceof Float64Array) return 14;
          if (o instanceof DataView) return 15;
        }
        if (o instanceof ArrayBuffer) return 16;
        // Feature check for `SharedArrayBuffer` before doing a type-check.
        if (globalThis.SharedArrayBuffer !== undefined &&
            o instanceof SharedArrayBuffer) {
            return 17;
        }
        if (o instanceof Promise) return 18;
        return 19;
      },
      EF: x0 => x0.pointerType,
      EG: x0 => x0.status,
      EH: x0 => x0.selectionStart,
      EI: () => globalThis.Intl,
      EJ: (x0,x1) => x0.createImageBitmap(x1),
      EK: x0 => x0.navigator,
      EL: x0 => x0.repeat,
      EM: (x0,x1) => x0.getIdToken(x1),
      EN: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      EO: x0 => x0.fontManifest,
      F: () => new Error().stack,
      FB: x0 => new Uint32Array(x0),
      FC: x0 => x0.length,
      FD: (handle) => clearTimeout(handle),
      FE: x0 => x0.language,
      FF: x0 => x0.pointerId,
      FG: x0 => x0.getReader(),
      FH: x0 => x0.selectionEnd,
      FI: (x0,x1) => x0.segment(x1),
      FJ: x0 => new Blob(x0),
      FK: x0 => new Blob(x0),
      FL: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      FM: x0 => x0.providerId,
      FN: x0 => x0.hostname,
      FO: x0 => x0.assetManifest,
      G: s => JSON.stringify(s),
      GB: x0 => new Float32Array(x0),
      GC: (x0,x1) => x0.querySelectorAll(x1),
      GD: x0 => x0.maxTouchPoints,
      GE: (x0,x1,x2,x3) => x0.register(x1,x2,x3),
      GF: x0 => x0.getCoalescedEvents(),
      GG: x0 => x0.read(),
      GH: (x0,x1) => { x0.name = x1 },
      GI: x0 => x0.index,
      GJ: x0 => x0.close(),
      GK: x0 => globalThis.fetch(x0),
      GL: x0 => x0.userAgent,
      GM: x0 => x0.uid,
      GN: x0 => x0.location,
      GO: x0 => x0.buildConfig,
      H: Function.prototype.call.bind(Number.prototype.toString),
      HB: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmF32ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      HC: (x0,x1) => x0.getAttribute(x1),
      HD: x0 => x0.platform,
      HE: () => globalThis.window.FinalizationRegistry,
      HF: s => s.trimLeft(),
      HG: x0 => x0.value,
      HH: (x0,x1) => { x0.placeholder = x1 },
      HI: x0 => x0.next(),
      HJ: x0 => x0.naturalHeight,
      HK: x0 => x0.arrayBuffer(),
      HL: (x0,x1,x2,x3) => x0.open(x1,x2,x3),
      HM: x0 => x0.providerData,
      HN: x0 => x0.sessionStorage,
      HO: x0 => x0.length,
      I: Function.prototype.call.bind(String.prototype.indexOf),
      IB: x0 => new Float64Array(x0),
      IC: x0 => x0.remove(),
      ID: s => new Date(s * 1000).getTimezoneOffset() * 60,
      IE: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      IF: (x0,x1) => x0[x1],
      IG: x0 => x0.done,
      IH: (x0,x1) => { x0.autocomplete = x1 },
      II: x0 => x0.value,
      IJ: x0 => x0.naturalWidth,
      IK: x0 => x0.readyState,
      IL: (x0,x1) => x0.querySelector(x1),
      IM: x0 => x0.tenantId,
      IN: x0 => x0.name,
      IO: x0 => x0.getReader(),
      J: (s, p, i) => s.lastIndexOf(p, i),
      JB: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmF64ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      JC: (x0,x1) => x0.appendChild(x1),
      JD: Date.now,
      JE: x0 => new window.FinalizationRegistry(x0),
      JF: x0 => x0.index,
      JG: x0 => x0.cancel(),
      JH: (x0,x1) => { x0.type = x1 },
      JI: x0 => x0.done,
      JJ: (x0,x1) => { x0.src = x1 },
      JK: x0 => x0.bufferedAmount,
      JL: (x0,x1) => x0.getAttribute(x1),
      JM: x0 => x0.refreshToken,
      JN: (x0,x1,x2) => globalThis.firebase_core.registerVersion(x0,x1,x2),
      JO: x0 => x0.value,
      K: (exn) => {
        if (exn instanceof Error) {
          return exn.stack;
        } else {
          return null;
        }
      },
      KB: x0 => new ArrayBuffer(x0),
      KC: (x0,x1) => x0.append(x1),
      KD: (x0,x1) => x0.contains(x1),
      KE: (x0,x1) => x0.unregister(x1),
      KF: (x0,x1) => x0.exec(x1),
      KG: x0 => x0.body,
      KH: (x0,x1) => { x0.name = x1 },
      KI: (o, m, a) => o[m].apply(o, a),
      KJ: x0 => x0.displayHeight,
      KK: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      KL: (x0,x1) => x0.debug(x1),
      KM: x0 => x0.photoURL,
      KN: x0 => x0.measurementId,
      KO: x0 => x0.done,
      L: o => o === undefined,
      LB: (x0,x1,x2) => new Uint8Array(x0,x1,x2),
      LC: (x0,x1,x2,x3) => x0.setProperty(x1,x2,x3),
      LD: (decoder, codeUnits) => decoder.decode(codeUnits),
      LE: x0 => x0.preventDefault(),
      LF: s => s.toUpperCase(),
      LG: x0 => x0.headers,
      LH: (x0,x1) => { x0.placeholder = x1 },
      LI: x0 => x0.iterator,
      LJ: x0 => x0.displayWidth,
      LK: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      LL: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      LM: x0 => x0.phoneNumber,
      LN: x0 => x0.appId,
      LO: x0 => x0.read(),
      M: o => String(o),
      MB: (x0,x1,x2) => new DataView(x0,x1,x2),
      MC: x0 => x0.style,
      MD: () => new TextDecoder("utf-8", {fatal: true}),
      ME: x0 => x0.parent,
      MF: x0 => x0.length,
      MG: x0 => x0.signal,
      MH: (x0,x1) => { x0.scrollTop = x1 },
      MI: () => globalThis.Symbol,
      MJ: x0 => x0.duration,
      MK: (x0,x1) => x0.getContext(x1),
      ML: x0 => ({createScriptURL: x0}),
      MM: x0 => x0.lastSignInTime,
      MN: x0 => x0.messagingSenderId,
      MO: x0 => x0.body,
      N: (c) =>
      queueMicrotask(() => dartInstance.exports.$invokeCallback(c)),
      NB: (o, p) => o[p],
      NC: x0 => x0.debugShowSemanticsNodes,
      ND: () => new TextDecoder("utf-8", {fatal: false}),
      NE: x0 => x0.timeStamp,
      NF: x0 => x0.flags,
      NG: (x0,x1) => x0.mark(x1),
      NH: (x0,x1,x2) => x0.setSelectionRange(x1,x2),
      NI: (x0,x1) => new Intl.Segmenter(x0,x1),
      NJ: (x0,x1) => ({frameIndex: x0,completeFramesOnly: x1}),
      NK: (x0,x1,x2,x3,x4,x5) => x0.drawImage(x1,x2,x3,x4,x5),
      NL: (x0,x1,x2) => x0.createPolicy(x1,x2),
      NM: x0 => x0.creationTime,
      NN: x0 => x0.authDomain,
      NO: (x0,x1) => new OffscreenCanvas(x0,x1),
      O: (x0,x1) => x0.didCreateEngineInitializer(x1),
      OB: (o) => new DataView(o.buffer, o.byteOffset, o.byteLength),
      OC: o => o,
      OD: (a, i, v) => a[i] = v,
      OE: (x0,x1) => x0.hasAttribute(x1),
      OF: (a, s) => a.join(s),
      OG: (x0,x1,x2,x3) => x0.measure(x1,x2,x3),
      OH: (x0,x1,x2) => x0.setSelectionRange(x1,x2),
      OI: x0 => x0.Segmenter,
      OJ: (x0,x1) => x0.decode(x1),
      OK: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      OL: (x0,x1) => x0.createScriptURL(x1),
      OM: x0 => x0.metadata,
      ON: x0 => x0.projectId,
      OO: x0 => x0.assetBase,
      P: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      PB: Function.prototype.call.bind(Object.getOwnPropertyDescriptor(DataView.prototype, 'byteLength').get),
      PC: o => {
        if (o === undefined || o === null) return 0;
        if (typeof o === 'boolean') return 1;
        return 2;
      },
      PD: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmI8ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      PE: x0 => x0.type,
      PF: (x0,x1) => x0.error(x1),
      PG: (x0,x1) => ({bubbles: x0,detail: x1}),
      PH: s => {
        if (/[[\]{}()*+?.\\^$|]/.test(s)) {
            s = s.replace(/[[\]{}()*+?.\\^$|]/g, '\\$&');
        }
        return s;
      },
      PI: x0 => x0.buffer,
      PJ: x0 => x0.image,
      PK: (x0,x1,x2,x3) => x0.toBlob(x1,x2,x3),
      PL: x0 => x0.head,
      PM: x0 => x0.isAnonymous,
      PN: (x0,x1,x2,x3,x4,x5,x6,x7) => ({apiKey: x0,authDomain: x1,databaseURL: x2,projectId: x3,storageBucket: x4,messagingSenderId: x5,measurementId: x6,appId: x7}),
      PO: x0 => x0.loader,
      Q: (wasmFunction,f) => finalizeWrapper(f, function() { return wasmFunction(f,arguments.length) }),
      QB: o => o.byteOffset,
      QC: (x0,x1) => x0.warn(x1),
      QD: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmI16ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      QE: (x0,x1) => x0.getModifierState(x1),
      QF: () => globalThis.console,
      QG: (x0,x1) => new CustomEvent(x0,x1),
      QH: x0 => x0.keyCode,
      QI: x0 => x0.wasmMemory,
      QJ: x0 => x0.close(),
      QK: x0 => x0.arrayBuffer(),
      QL: (x0,x1) => { x0.nonce = x1 },
      QM: x0 => x0.emailVerified,
      QN: (x0,x1) => globalThis.firebase_core.initializeApp(x0,x1),
      QO: () => globalThis._flutter,
      R: (x0,x1) => ({initializeEngine: x0,autoStart: x1}),
      RB: o => o.buffer,
      RC: x0 => x0.console,
      RD: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmI32ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      RE: x0 => x0.buttons,
      RF: s => s.trimRight(),
      RG: (x0,x1) => x0.dispatchEvent(x1),
      RH: (x0,x1) => x0.scrollIntoView(x1),
      RI: () => globalThis.window._flutter_skwasmInstance,
      RJ: (x0,x1,x2,x3,x4) => ({type: x0,data: x1,premultiplyAlpha: x2,colorSpaceConversion: x3,preferAnimation: x4}),
      RK: x0 => x0.type,
      RL: (x0,x1) => x0.querySelectorAll(x1),
      RM: x0 => x0.email,
      RN: x0 => globalThis.firebase_core.initializeApp(x0),
      S: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      SB: Function.prototype.call.bind(DataView.prototype.getUint8),
      SC: () => globalThis.window,
      SD: (s) => +s,
      SE: x0 => x0.ctrlKey,
      SF: x0 => x0.blur(),
      SG: x0 => x0.performance,
      SH: x0 => x0.multiViewEnabled,
      SI: () => new TextDecoder(),
      SJ: x0 => new window.ImageDecoder(x0),
      SK: x0 => x0.size,
      SL: (x0,x1) => x0.item(x1),
      SM: x0 => x0.displayName,
      SN: x0 => x0.storageBucket,
      T: x0 => new Promise(x0),
      TB: (b, o) => new DataView(b, o),
      TC: (o, c) => o instanceof c,
      TD: s => {
        if (!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(s)) {
          return NaN;
        }
        return parseFloat(s);
      },
      TE: x0 => x0.getBoundingClientRect(),
      TF: x0 => x0.button,
      TG: Function.prototype.call.bind(DataView.prototype.setBigInt64),
      TH: (x0,x1) => x0.replaceWith(x1),
      TI: (map, o, v) => map.set(o, v),
      TJ: x0 => x0.name,
      TK: (x0,x1) => { x0.imageSmoothingQuality = x1 },
      TL: x0 => x0.nonce,
      TM: x0 => globalThis.firebase_auth.multiFactor(x0),
      TN: x0 => x0.databaseURL,
      U: (x0,x1,x2) => x0.call(x1,x2),
      UB: (b, o, l) => new DataView(b, o, l),
      UC: (string, token) => string.split(token),
      UD: s => s.trim(),
      UE: x0 => x0.y,
      UF: (x0,x1) => x0.prepend(x1),
      UG: (o, start, length) => new BigInt64Array(o.buffer, o.byteOffset + start, length),
      UH: (x0,x1) => { x0.className = x1 },
      UI: (map, o) => map.get(o),
      UJ: x0 => x0.repetitionCount,
      UK: (x0,x1) => { x0.imageSmoothingEnabled = x1 },
      UL: x0 => x0.length,
      UM: x0 => x0.call(),
      UN: x0 => x0.apiKey,
      V: (constructor, args) => {
        const factoryFunction = constructor.bind.apply(
            constructor, [null, ...args]);
        return new factoryFunction();
      },
      VB: Function.prototype.call.bind(DataView.prototype.getFloat64),
      VC: o => o instanceof Array,
      VD: x0 => x0.classList,
      VE: x0 => x0.x,
      VF: x0 => x0.parentElement,
      VG: Function.prototype.call.bind(DataView.prototype.getBigInt64),
      VH: (x0,x1) => { x0.tabIndex = x1 },
      VI: () => new WeakMap(),
      VJ: x0 => x0.frameCount,
      VK: (x0,x1) => { x0.height = x1 },
      VL: x0 => x0.document,
      VM: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      VN: x0 => x0.options,
      W: x0 => new Array(x0),
      WB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Float64Array) return 1;
        return 2;
      },
      WC: (a, i) => a[i],
      WD: x0 => x0.relatedTarget,
      WE: x0 => x0.top,
      WF: x0 => x0.innerHeight,
      WG: (x0,x1,x2,x3) => x0.pushState(x1,x2,x3),
      WH: (x0,x1) => { x0.action = x1 },
      WI: x0 => x0.debugSkipFontRetryDelay,
      WJ: x0 => x0.selectedTrack,
      WK: (x0,x1) => { x0.width = x1 },
      WL: (x0,x1) => { x0.src = x1 },
      WM: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      WN: () => globalThis.firebase_core.SDK_VERSION,
      X: o => [o],
      XB: Function.prototype.call.bind(DataView.prototype.setFloat64),
      XC: a => a.length,
      XD: x0 => x0.hasFocus(),
      XE: x0 => x0.left,
      XF: x0 => x0.innerWidth,
      XG: x0 => x0.history,
      XH: (x0,x1) => { x0.method = x1 },
      XI: (x0,x1,x2) => x0.set(x1,x2),
      XJ: x0 => x0.completed,
      XK: x0 => x0.naturalHeight,
      XL: (x0,x1) => { x0.src = x1 },
      XM: (x0,x1,x2) => x0.onIdTokenChanged(x1,x2),
      XN: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      Y: (o0, o1) => [o0, o1],
      YB: (t, s) => t.set(s),
      YC: (x0,x1) => x0.test(x1),
      YD: x0 => x0.shiftKey,
      YE: x0 => x0.scrollTop,
      YF: x0 => x0.height,
      YG: x0 => x0.search,
      YH: (x0,x1) => { x0.noValidate = x1 },
      YI: x0 => x0.fontFallbackBaseUrl,
      YJ: x0 => x0.ready,
      YK: x0 => x0.naturalWidth,
      YL: (x0,x1) => { x0.defer = x1 },
      YM: x0 => x0.toJSON(),
      YN: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      Z: (o0, o1, o2) => [o0, o1, o2],
      ZB: Function.prototype.call.bind(DataView.prototype.setFloat32),
      ZC: x0 => x0.userAgent,
      ZD: x0 => x0.body,
      ZE: x0 => x0.offsetTop,
      ZF: x0 => x0.width,
      ZG: x0 => x0.location,
      ZH: x0 => x0.click(),
      ZI: (handle) => clearInterval(handle),
      ZJ: x0 => x0.tracks,
      ZK: (x0,x1) => { x0.src = x1 },
      ZL: (x0,x1) => { x0.async = x1 },
      ZM: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      ZN: (x0,x1) => ({createScript: x0,createScriptURL: x1}),
      a: (o0, o1, o2, o3) => [o0, o1, o2, o3],
      aB: Function.prototype.call.bind(DataView.prototype.getFloat32),
      aC: x0 => x0.navigator,
      aD: x0 => x0.visibilityState,
      aE: x0 => x0.scrollLeft,
      aF: x0 => x0.clientHeight,
      aG: x0 => x0.pathname,
      aH: (x0,x1) => x0.getElementsByClassName(x1),
      aI: (ms, c) =>
      setInterval(() => dartInstance.exports.$invokeCallback(c), ms),
      aJ: () => globalThis.window.ImageDecoder,
      aK: (x0,x1) => { x0.onerror = x1 },
      aL: x0 => x0.trustedTypes,
      aM: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      aN: (x0,x1) => x0.createScriptURL(x1),
      b: (x0,x1,x2) => { x0[x1] = x2 },
      bB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Float32Array) return 1;
        return 2;
      },
      bC: Function.prototype.call.bind(String.prototype.toLowerCase),
      bD: (x0,x1,x2) => x0.removeEventListener(x1,x2),
      bE: x0 => x0.offsetLeft,
      bF: x0 => x0.clientWidth,
      bG: (x0,x1,x2,x3) => x0.replaceState(x1,x2,x3),
      bH: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmF32ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      bI: () => Date.now(),
      bJ: x0 => ({type: x0}),
      bK: (x0,x1) => { x0.onload = x1 },
      bL: () => globalThis.console,
      bM: (x0,x1,x2) => x0.onAuthStateChanged(x1,x2),
      bN: (x0,x1,x2) => x0.createScript(x1,x2),
      c: o => o,
      cB: Function.prototype.call.bind(DataView.prototype.getUint32),
      cC: Object.is,
      cD: x0 => x0.disconnect(),
      cE: x0 => x0.offsetParent,
      cF: x0 => x0.isConnected,
      cG: o => {
        const proto = Object.getPrototypeOf(o);
        return proto === Object.prototype || proto === null;
      },
      cH: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmF64ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      cI: (x0,x1,x2) => x0.insertBefore(x1,x2),
      cJ: (x0,x1) => new Blob(x0,x1),
      cK: () => new Array(),
      cL: x0 => x0.trustedTypes,
      cM: (x0,x1,x2) => ({errorMap: x0,persistence: x1,popupRedirectResolver: x2}),
      cN: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      d: (o, p) => o[p],
      dB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Uint32Array) return 1;
        return 2;
      },
      dC: x0 => x0.vendor,
      dD: x0 => new Intl.Locale(x0),
      dE: x0 => x0.offsetY,
      dF: x0 => x0.head,
      dG: o => Object.keys(o),
      dH: (x0,x1) => x0.dispatchEvent(x1),
      dI: x0 => x0.id,
      dJ: x0 => globalThis.URL.createObjectURL(x0),
      dK: (x0,x1) => new WebSocket(x0,x1),
      dL: (wasmFunction,f) => finalizeWrapper(f, function() { return wasmFunction(f,arguments.length) }),
      dM: (x0,x1) => globalThis.firebase_auth.initializeAuth(x0,x1),
      dN: (o, p) => delete o[p],
      e: () => globalThis,
      eB: Function.prototype.call.bind(DataView.prototype.getInt32),
      eC: (x0,x1) => x0.createTextNode(x1),
      eD: x0 => x0.region,
      eE: x0 => x0.offsetX,
      eF: (x0,x1) => { x0.content = x1 },
      eG: x0 => x0.state,
      eH: (x0,x1) => x0.createEvent(x1),
      eI: x0 => x0.offsetHeight,
      eJ: (x0,x1) => x0.createElement(x1),
      eK: x0 => x0.reason,
      eL: x0 => { globalThis.onGoogleLibraryLoad = x0 },
      eM: () => globalThis.firebase_auth.browserPopupRedirectResolver,
      eN: (x0,x1) => { x0.text = x1 },
      f: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      fB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Int32Array) return 1;
        return 2;
      },
      fC: (x0,x1) => { x0.id = x1 },
      fD: x0 => x0.script,
      fE: (o, p, r) => o.replace(p, () => r),
      fF: (x0,x1) => { x0.name = x1 },
      fG: x0 => x0.hash,
      fH: (x0,x1,x2,x3) => x0.initEvent(x1,x2,x3),
      fI: x0 => x0.offsetWidth,
      fJ: (x0,x1) => x0.appendChild(x1),
      fK: x0 => x0.code,
      fL: (x0,x1,x2) => x0.setAttribute(x1,x2),
      fM: () => globalThis.firebase_auth.debugErrorMap,
      fN: (x0,x1) => { x0.text = x1 },
      g: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      gB: o => o instanceof Uint16Array,
      gC: (x0,x1) => { x0.nonce = x1 },
      gD: x0 => x0.language,
      gE: (x0,x1) => { x0.lastIndex = x1 },
      gF: (x0,x1) => x0.removeChild(x1),
      gG: x0 => x0.state,
      gH: x0 => x0.readText(),
      gI: x0 => x0.stopPropagation(),
      gJ: x0 => x0.click(),
      gK: (o, t) => typeof o === t,
      gL: (x0,x1) => { x0.id = x1 },
      gM: () => globalThis.firebase_auth.browserSessionPersistence,
      gN: x0 => x0.trustedTypes,
      h: (x0,x1) => ({addView: x0,removeView: x1}),
      hB: Function.prototype.call.bind(DataView.prototype.getUint16),
      hC: x0 => x0.nonce,
      hD: x0 => x0.languages,
      hE: (s, m) => {
        try {
          return new RegExp(s, m);
        } catch (e) {
          return String(e);
        }
      },
      hF: x0 => x0.firstChild,
      hG: (x0,x1) => x0.go(x1),
      hH: x0 => x0.clipboard,
      hI: x0 => x0.disabled,
      hJ: x0 => x0.remove(),
      hK: x0 => x0.data,
      hL: x0 => globalThis.firebase_auth.OAuthProvider.credentialFromError(x0),
      hM: () => globalThis.firebase_auth.browserLocalPersistence,
      hN: (x0,x1) => { x0.crossOrigin = x1 },
      i: (l, r) => l === r,
      iB: o => o instanceof Int16Array,
      iC: () => globalThis.window.flutterConfiguration,
      iD: (x0,x1) => x0.observe(x1),
      iE: o => o instanceof RegExp,
      iF: x0 => x0.viewConstraints,
      iG: (x0,x1) => x0.querySelectorAll(x1),
      iH: (x0,x1) => x0.writeText(x1),
      iI: (x0,x1) => { x0.min = x1 },
      iJ: x0 => globalThis.URL.revokeObjectURL(x0),
      iK: (x0,x1,x2) => x0.close(x1,x2),
      iL: x0 => x0.session,
      iM: () => globalThis.firebase_auth.indexedDBLocalPersistence,
      iN: (x0,x1) => { x0.type = x1 },
      j: x0 => x0.random(),
      jB: Function.prototype.call.bind(DataView.prototype.getInt16),
      jC: (x0,x1) => x0.attachShadow(x1),
      jD: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      jE: x0 => x0.dotAll,
      jF: x0 => x0.hostElement,
      jG: (x0,x1) => x0.requestAnimationFrame(x1),
      jH: x0 => x0.unlock(),
      jI: (x0,x1) => { x0.max = x1 },
      jJ: x0 => x0.body,
      jK: x0 => x0.close(),
      jL: x0 => x0.phoneNumber,
      jM: x0 => globalThis.firebase_core.getApp(x0),
      jN: (o) => Array.isArray(o) || o instanceof Array,
      k: o => o,
      kB: o => o instanceof Uint8ClampedArray,
      kC: (x0,x1) => x0.createElement(x1),
      kD: x0 => new ResizeObserver(x0),
      kE: x0 => x0.unicode,
      kF: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      kG: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      kH: (x0,x1) => x0.lock(x1),
      kI: (x0,x1) => { x0.disabled = x1 },
      kJ: (x0,x1) => { x0.display = x1 },
      kK: (x0,x1) => x0.send(x1),
      kL: x0 => x0.uid,
      kM: () => globalThis.firebase_core.getApp(),
      kN: () => globalThis.firebase_core.getApps(),
      l: o => {
        if (o === undefined || o === null) return 0;
        if (typeof o === 'number') return 1;
        return 2;
      },
      lB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Uint8Array) return 1;
        return 2;
      },
      lC: x0 => x0.scale,
      lD: (x0,x1) => x0.getPropertyValue(x1),
      lE: x0 => x0.ignoreCase,
      lF: x0 => ({runApp: x0}),
      lG: x0 => x0.now(),
      lH: x0 => x0.orientation,
      lI: (x0,x1) => { x0.scrollLeft = x1 },
      lJ: x0 => x0.style,
      lK: (x0,x1) => { x0.binaryType = x1 },
      lL: x0 => x0.enrollmentTime,
      lM: x0 => x0.user,
      lN: (x0,x1,x2) => x0.addEventListener(x1,x2),
      m: () => globalThis.Math,
      mB: Function.prototype.call.bind(DataView.prototype.setInt32),
      mC: x0 => x0.visualViewport,
      mD: x0 => globalThis.parseFloat(x0),
      mE: x0 => x0.multiline,
      mF: () => Date.now(),
      mG: x0 => x0.performance,
      mH: (x0,x1) => x0.querySelector(x1),
      mI: (x0,x1) => { x0.spellcheck = x1 },
      mJ: (x0,x1) => { x0.download = x1 },
      mK: x0 => x0.abort(),
      mL: x0 => x0.factorId,
      mM: x0 => globalThis.firebase_auth.OAuthProvider.credentialFromResult(x0),
      mN: (x0,x1) => x0.removeChild(x1),
      n: (x0,x1,x2,x3) => x0.addEventListener(x1,x2,x3),
      nB: Function.prototype.call.bind(DataView.prototype.setUint32),
      nC: x0 => x0.devicePixelRatio,
      nD: (x0,x1) => x0.getComputedStyle(x1),
      nE: (o, p, r) => o.replaceAll(p, () => r),
      nF: () => typeof dartUseDateNowForTicks !== "undefined",
      nG: (d, digits) => d.toFixed(digits),
      nH: (x0,x1) => { x0.title = x1 },
      nI: (x0,x1) => { x0.disabled = x1 },
      nJ: (x0,x1) => { x0.href = x1 },
      nK: (x0,x1,x2,x3,x4,x5,x6,x7,x8,x9) => x0.drawImage(x1,x2,x3,x4,x5,x6,x7,x8,x9),
      nL: x0 => x0.displayName,
      nM: x0 => x0.username,
      nN: x0 => x0.firstChild,
      o: b => !!b,
      oB: Function.prototype.call.bind(DataView.prototype.setInt16),
      oC: x0 => x0.height,
      oD: x0 => x0.documentElement,
      oE: x0 => x0.deltaMode,
      oF: () => 1000 * performance.now(),
      oG: x0 => x0.maxHeight,
      oH: (x0,x1) => x0.vibrate(x1),
      oI: (a, i) => a.splice(i, 1),
      oJ: () => globalThis.document,
      oK: (x0,x1) => x0.getContext(x1),
      oL: x0 => x0.hints,
      oM: x0 => x0.providerId,
      oN: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      p: () => globalThis.document,
      pB: Function.prototype.call.bind(DataView.prototype.setUint16),
      pC: x0 => x0.width,
      pD: x0 => x0.computedStyleMap(),
      pE: x0 => x0.deltaY,
      pF: x0 => x0.pop(),
      pG: x0 => x0.maxWidth,
      pH: x0 => x0.arrayBuffer(),
      pI: a => a.pop(),
      pJ: Function.prototype.call.bind(DataView.prototype.getBigUint64),
      pK: (x0,x1) => { x0.height = x1 },
      pL: x0 => x0.tenantId,
      pM: x0 => x0.profile,
      pN: (x0,x1) => x0.item(x1),
      q: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      qB: Function.prototype.call.bind(DataView.prototype.setUint8),
      qC: x0 => x0.screen,
      qD: (x0,x1) => x0.get(x1),
      qE: x0 => x0.deltaX,
      qF: (x0,x1) => x0.getItem(x1),
      qG: x0 => x0.minHeight,
      qH: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof ArrayBuffer) return 1;
        if (globalThis.SharedArrayBuffer !== undefined &&
            o instanceof SharedArrayBuffer) {
          return 2;
        }
        return 3;
      },
      qI: x0 => new WeakRef(x0),
      qJ: () => new FileReader(),
      qK: (x0,x1) => { x0.width = x1 },
      qL: x0 => x0.phoneNumber,
      qM: x0 => x0.isNewUser,
      qN: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      r: (x0,x1) => x0.focus(x1),
      rB: Function.prototype.call.bind(DataView.prototype.setInt8),
      rC: (string, times) => string.repeat(times),
      rD: (o, p) => p in o,
      rE: x0 => x0.wheelDeltaY,
      rF: x0 => x0.localStorage,
      rG: x0 => x0.minWidth,
      rH: x0 => x0.status,
      rI: x0 => x0.deref(),
      rJ: (x0,x1) => x0.readAsArrayBuffer(x1),
      rK: (x0,x1) => x0.transferFromImageBitmap(x1),
      rL: x0 => x0.email,
      rM: x0 => globalThis.firebase_auth.getAdditionalUserInfo(x0),
      rN: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      s: () => ({}),
      sB: Function.prototype.call.bind(DataView.prototype.getInt8),
      sC: o => {
        if (o === null || o === undefined) return 0;
        if (typeof(o) === 'string') return 1;
        return 2;
      },
      sD: (x0,x1) => { x0.textContent = x1 },
      sE: x0 => x0.wheelDeltaX,
      sF: () => globalThis.window,
      sG: (x0,x1) => x0.removeProperty(x1),
      sH: (x0,x1) => x0.fetch(x1),
      sI: () => globalThis.WeakRef,
      sJ: x0 => x0.result,
      sK: x0 => x0.rasterEndMilliseconds,
      sL: (x0,x1) => globalThis.firebase_auth.getMultiFactorResolver(x0,x1),
      sM: (x0,x1) => globalThis.firebase_auth.signInWithPopup(x0,x1),
      sN: x0 => x0.name,
      t: (o, p, v) => o[p] = v,
      tB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Int8Array) return 1;
        return 2;
      },
      tC: x0 => x0.tabIndex,
      tD: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      tE: x0 => x0.bottom,
      tF: () => {
        return typeof process != "undefined" &&
               Object.prototype.toString.call(process) == "[object process]" &&
               process.platform == "win32"
      },
      tG: (x0,x1) => x0.add(x1),
      tH: x0 => x0.content,
      tI: (o, offsetInBytes, lengthInBytes) => {
        var dst = new ArrayBuffer(lengthInBytes);
        new Uint8Array(dst).set(new Uint8Array(o, offsetInBytes, lengthInBytes));
        return new DataView(dst);
      },
      tJ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      tK: x0 => x0.rasterStartMilliseconds,
      tL: x0 => x0.customData,
      tM: (x0,x1) => x0.setCustomParameters(x1),
      tN: x0 => x0.parentNode,
      u: () => [],
      uB: (o, start, length) => new Float64Array(o.buffer, o.byteOffset + start, length),
      uC: (x0,x1) => x0.contains(x1),
      uD: x0 => x0.matches,
      uE: x0 => x0.right,
      uF: () => {
        // On browsers return `globalThis.location.href`
        if (globalThis.location != null) {
          return globalThis.location.href;
        }
        return null;
      },
      uG: x0 => x0.data,
      uH: x0 => x0.document,
      uI: (a, s, e) => a.slice(s, e),
      uJ: (x0,x1,x2,x3) => x0.addEventListener(x1,x2,x3),
      uK: x0 => x0.imageBitmaps,
      uL: x0 => x0.message,
      uM: (x0,x1) => x0.addScope(x1),
      uN: x0 => x0.length,
      v: (a, i) => a.push(i),
      vB: (o, start, length) => new Float32Array(o.buffer, o.byteOffset + start, length),
      vC: x0 => x0.activeElement,
      vD: (x0,x1) => x0.matchMedia(x1),
      vE: x0 => x0.clientY,
      vF: () => new AbortController(),
      vG: (x0,x1) => x0.removeAttribute(x1),
      vH: x0 => new Uint8Array(x0),
      vI: (x0,x1,x2,x3,x4,x5) => globalThis.hayaiPayWithPhantom(x0,x1,x2,x3,x4,x5),
      vJ: (x0,x1,x2,x3) => x0.removeEventListener(x1,x2,x3),
      vK: x0 => x0.canvasKitMaximumSurfaces,
      vL: x0 => x0.code,
      vM: () => new firebase_auth.GoogleAuthProvider(),
      vN: x0 => x0.files,
      w: x0 => new Int8Array(x0),
      wB: (o, start, length) => new Uint32Array(o.buffer, o.byteOffset + start, length),
      wC: x0 => x0.parentNode,
      wD: x0 => x0.matches,
      wE: x0 => x0.clientX,
      wF: (x0,x1,x2,x3,x4,x5) => ({method: x0,headers: x1,body: x2,credentials: x3,redirect: x4,signal: x5}),
      wG: (x0,x1) => { x0.value = x1 },
      wH: (x0,x1,x2) => x0.slice(x1,x2),
      wI: () => globalThis.hayaiIsPhantomAvailable(),
      wJ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      wK: x0 => x0.hostElement,
      wL: x0 => x0.idToken,
      wM: (x0,x1,x2) => globalThis.firebase_auth.sendPasswordResetEmail(x0,x1,x2),
      wN: (x0,x1,x2) => x0.removeEventListener(x1,x2),
      x: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmI8ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      xB: (o, start, length) => new Int32Array(o.buffer, o.byteOffset + start, length),
      xC: x0 => x0.tagName,
      xD: o => typeof o === 'function' && o[jsWrappedDartFunctionSymbol] === true,
      xE: x0 => x0.changedTouches,
      xF: (x0,x1) => globalThis.fetch(x0,x1),
      xG: (x0,x1) => { x0.value = x1 },
      xH: (x0,x1) => x0.decode(x1),
      xI: (x0,x1,x2) => x0.setItem(x1,x2),
      xJ: () => new XMLHttpRequest(),
      xK: x0 => x0.location,
      xL: x0 => x0.secret,
      xM: (x0,x1,x2) => globalThis.firebase_auth.createUserWithEmailAndPassword(x0,x1,x2),
      xN: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      y: x0 => new Uint8Array(x0),
      yB: (o, start, length) => new Uint16Array(o.buffer, o.byteOffset + start, length),
      yC: x0 => x0.target,
      yD: f => f.dartFunction,
      yE: x0 => x0.key,
      yF: (x0,x1) => x0.get(x1),
      yG: x0 => x0.value,
      yH: (x0,x1) => x0.adoptText(x1),
      yI: x0 => x0.close(),
      yJ: (x0,x1,x2,x3) => x0.open(x1,x2,x3),
      yK: (x0,x1) => x0.getModifierState(x1),
      yL: x0 => x0.accessToken,
      yM: (x0,x1,x2) => globalThis.firebase_auth.signInWithEmailAndPassword(x0,x1,x2),
      yN: x0 => x0.target,
      z: x0 => new Uint8ClampedArray(x0),
      zB: (o, start, length) => new Int16Array(o.buffer, o.byteOffset + start, length),
      zC: x0 => x0.clientY,
      zD: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      zE: x0 => x0.identifier,
      zF: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2) { return wasmFunction(f,arguments.length,x0,x1,x2) }),
      zG: x0 => x0.selectionDirection,
      zH: x0 => x0.first(),
      zI: (o, p, v) => o[p] = v,
      zJ: x0 => x0.send(),
      zK: x0 => x0.metaKey,
      zL: x0 => x0.signInMethod,
      zM: x0 => globalThis.firebase_auth.signInAnonymously(x0),
      zN: (x0,x1) => { x0.accept = x1 },

    };

    const baseImports = {
      _: dart2wasm,
      Math: Math,
      Date: Date,
      Object: Object,
      Array: Array,
      Reflect: Reflect,
      WebAssembly: {
        JSTag: WebAssembly.JSTag,
      },
      "": new Proxy({}, { get(_, prop) { return prop; } }),

    };

        async function handleDeferredModuleBytes(moduleName, source) {
      const builtins = this.builtins;
      source = await source;
      const module = await ((typeof Response != 'undefined' && source instanceof Response)
          ? _compileStreaming(source, builtins)
          : WebAssembly.compile(source, builtins));
      let moduleInstance = await WebAssembly.instantiate(module, {
        ...baseImports,
        ...additionalImports,
        "M": dartInstance.exports,
      });
    }
    const moduleLoadingHelper = {
      "loadDeferredModules": async (moduleNames) => {
        if (!loadDeferredModules) {
          throw "No implementation of loadDeferredModules provided.";
        }
        await loadDeferredModules(moduleNames, handleDeferredModuleBytes.bind(this));
      },
      "loadDeferredId": async (loadId) => {
        if (!loadDeferredId) {
          throw "No implementation of loadDeferredId provided.";
        }
        await loadDeferredId(loadId, handleDeferredModuleBytes.bind(this));
      },
    };


    dartInstance = await WebAssembly.instantiate(this.module, {
      ...baseImports,
      ...additionalImports,
      "moduleLoadingHelper": moduleLoadingHelper,
    });

    return new InstantiatedApp(this, dartInstance);
  }
}

class InstantiatedApp {
  constructor(compiledApp, instantiatedModule) {
    this.compiledApp = compiledApp;
    this.instantiatedModule = instantiatedModule;
  }

  // Call the main function with the given arguments.
  invokeMain(...args) {
    this.instantiatedModule.exports.$invokeMain(args);
  }
}
