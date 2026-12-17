"use strict";
(() => {
  var Bs = Object.defineProperty;
  var _o = Object.getOwnPropertySymbols;
  var qs = Object.prototype.hasOwnProperty,
    Vs = Object.prototype.propertyIsEnumerable;
  var vo = Math.pow,
    yo = (e, n, t) =>
      n in e ? Bs(e, n, { enumerable: !0, configurable: !0, writable: !0, value: t }) : (e[n] = t),
    ge = (e, n) => {
      for (var t in n || (n = {})) qs.call(n, t) && yo(e, t, n[t]);
      if (_o) for (var t of _o(n)) Vs.call(n, t) && yo(e, t, n[t]);
      return e;
    };
  var Ge = (e, n, t) =>
    new Promise((i, o) => {
      var r = (a) => {
          try {
            d(t.next(a));
          } catch (c) {
            o(c);
          }
        },
        s = (a) => {
          try {
            d(t.throw(a));
          } catch (c) {
            o(c);
          }
        },
        d = (a) => (a.done ? i(a.value) : Promise.resolve(a.value).then(r, s));
      d((t = t.apply(e, n)).next());
    });
  var st = "https://bzr.openai.com/v1/sdk/events",
    Eo = "https://bzrcdn.openai.com";
  var $t = "oppref",
    fe = "__oppref",
    So = "oppcref",
    at = "__oppcref",
    Mn = "oaiq_consent",
    Wt = "__oaiq_consent",
    dn = "__obref";
  var Co = "oaiq-web",
    ke = "0.1.106",
    bo = "oaiq_test_session_id",
    Io = "oaiq_test_pixel_id",
    Yt = "oaiq_test_session";
  var cn = Object.freeze({
    PixelId: "pid",
    SdkType: "st",
    SdkVersion: "sv",
    Timestamp: "t",
    EventCount: "ec",
  });
  var Ks = ["country", "city", "region", "postal_code", "zip_code"],
    Mo = /^[0-9a-f]{64}$/i,
    js =
      /^[\w!#$%&'*+/=?^`{|}~-]+(?:\.[\w!#$%&'*+/=?^`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i,
    Gs = 254,
    Zt = 1024,
    $s = 3,
    Ws = 2,
    Ys = /^[1-9][0-9]{7,14}$/,
    Qs = /^\+?[0-9]+$/,
    Xs = /[\s().-]+/g,
    Js = /[!"#$%&'()*+,\-./:;<=>?@ \[\\\]^_`{|}~\s]+/g,
    Zs = /^(?=[a-z0-9 -]*\d)[a-z0-9][a-z0-9 -]{0,31}$/i,
    ko = {
      australia: "au",
      brazil: "br",
      canada: "ca",
      france: "fr",
      germany: "de",
      "great britain": "gb",
      india: "in",
      ireland: "ie",
      italy: "it",
      japan: "jp",
      mexico: "mx",
      "new zealand": "nz",
      singapore: "sg",
      "south korea": "kr",
      spain: "es",
      switzerland: "ch",
      "u.k.": "gb",
      uk: "gb",
      "u.s.": "us",
      "u.s.a.": "us",
      "united arab emirates": "ae",
      "united kingdom": "gb",
      "united states": "us",
      "united states of america": "us",
      usa: "us",
    };
  function ea(e) {
    let n = e.trim().toLowerCase();
    return n.length <= Gs && js.test(n) ? n : void 0;
  }
  function na(e) {
    let n = e.trim().replace(Xs, "");
    if (!Qs.test(n) || n.startsWith("+0")) return;
    let t = n.startsWith("+") || n.startsWith("00"),
      i = n.replace(/^\+?0*/, "");
    if (!(t && i.startsWith("1") && i.length !== 11)) return Ys.test(i) ? i : void 0;
  }
  function Po(e) {
    if (e.length > Zt) return;
    let n = e.replace(Js, "").toLowerCase();
    return /\D/.test(n) ? n : void 0;
  }
  function dt(e) {
    let n = e.trim().toLowerCase().replace(/\s+/g, " ");
    return n.length > 0 && n.length <= 128 ? n : void 0;
  }
  function ta(e) {
    let n = dt(e);
    if (!n) return;
    let t = Object.prototype.hasOwnProperty.call(ko, n) ? ko[n] : void 0;
    if (t) return t;
    if (/^[a-z]{2}$/.test(n)) return n;
  }
  function ia(e) {
    let n = dt(e);
    return n && Zs.test(n) ? n : void 0;
  }
  var An = [
      {
        kind: "email",
        field: "email_sha256",
        wire: "em",
        maximum: $s,
        automatic: !0,
        normalize: ea,
      },
      {
        kind: "phone",
        field: "phone_number_sha256",
        wire: "ph",
        maximum: Ws,
        automatic: !0,
        normalize: na,
      },
      {
        kind: "externalId",
        field: "external_id_sha256",
        wire: "eid",
        maximum: 1,
        automatic: !1,
        normalize: (e) => e,
      },
      {
        kind: "firstName",
        field: "first_name_sha256",
        wire: "fn",
        maximum: 1,
        automatic: !0,
        normalize: Po,
      },
      {
        kind: "lastName",
        field: "last_name_sha256",
        wire: "ln",
        maximum: 1,
        automatic: !0,
        normalize: Po,
      },
    ],
    oa = [
      { kind: "country", field: "country", wire: "co", maximum: 1, normalize: ta },
      { kind: "city", field: "city", wire: "ct", maximum: 1, normalize: dt },
      { kind: "region", field: "region", wire: "rg", maximum: 1, normalize: dt },
      { kind: "postalCode", field: "postal_code", wire: "pc", maximum: 1, normalize: ia },
    ],
    ct = [...An.filter((e) => e.automatic), ...oa];
  function ra(e, n) {
    if (typeof e != "string" || e.length > Zt) return {};
    let t = e.trim();
    if (t.length === 0) return {};
    if (Mo.test(t)) return { hash: t.toLowerCase() };
    let i = n(t);
    return i ? { raw: i } : {};
  }
  function sa(e) {
    if (typeof e != "string" || e.length > Zt) return;
    let n = e.trim();
    return Mo.test(n) ? n.toLowerCase() : void 0;
  }
  function Ao(e) {
    if (!e || typeof e != "object" || Array.isArray(e)) return null;
    let n = e,
      t = {};
    for (let r of Ks) {
      let s = n[r];
      typeof s == "string" && s.length > 0 && (t[r] = s);
    }
    let i = An.map((r) => ({ definition: r, value: ra(n[r.field], r.normalize) })),
      o = i.find(({ definition: r }) => r.kind === "phone");
    return {
      identifiers: i,
      phoneNumberWithPlusHash:
        o != null && o.value.hash ? sa(n.phone_number_with_plus_sha256) : void 0,
      passthrough: t,
    };
  }
  function aa(e) {
    return Object.keys(e).length > 0 ? e : void 0;
  }
  function Qt(e, n, t) {
    let i = Object.assign({}, n);
    t && (i.phone_number_with_plus_sha256 = t);
    for (let { field: o, hash: r, phoneNumberWithPlusHash: s } of e)
      (r && (i[o] = r), s && (i.phone_number_with_plus_sha256 = s));
    return aa(i);
  }
  function Xt(e) {
    return Ge(this, null, function* () {
      let n = typeof window != "undefined" ? window.crypto : globalThis.crypto;
      if (!(n != null && n.subtle) || typeof TextEncoder == "undefined")
        throw new Error("Web Crypto SHA-256 is unavailable");
      let t = yield n.subtle.digest("SHA-256", new TextEncoder().encode(e));
      return Array.from(new Uint8Array(t), (i) => i.toString(16).padStart(2, "0")).join("");
    });
  }
  function Jt(e) {
    return new Promise((n, t) => {
      let i = setTimeout(() => {
        t(new Error("Web Crypto SHA-256 timed out"));
      }, 4e3);
      e.then(
        (o) => {
          (clearTimeout(i), n(o));
        },
        (o) => {
          (clearTimeout(i), t(o));
        },
      );
    });
  }
  function da(e, n) {
    return Ge(this, null, function* () {
      let t = Jt(Xt(e)),
        i = Jt(Xt(`+${e}`)).catch(() => {}),
        o = yield t;
      n == null || n(o);
      let r = yield i;
      return { hash: o, phoneNumberWithPlusHash: r };
    });
  }
  function ut(e, n) {
    let t = Ao(e);
    if (!t) return {};
    let i = Qt(
        t.identifiers.map(({ definition: a, value: c }) => ({ field: a.field, hash: c.hash })),
        t.passthrough,
        t.phoneNumberWithPlusHash,
      ),
      o = t.identifiers.filter(({ value: a }) => a.raw);
    if (o.length === 0) return { user: i };
    let r = {};
    for (let { definition: a } of o) r[a.kind] = 1;
    let s = {},
      d = Promise.all(
        t.identifiers.map(({ definition: a, value: c }) => {
          if (!c.raw) return Promise.resolve({ field: a.field, hash: c.hash });
          let u = (
            a.kind === "phone"
              ? da(c.raw, (h) => {
                  n == null || n(a.kind, { field: a.field, hash: h });
                })
              : Jt(Xt(c.raw)).then((h) => ({ hash: h, phoneNumberWithPlusHash: void 0 }))
          ).then(
            ({ hash: h, phoneNumberWithPlusHash: p }) => {
              let v = { field: a.field, hash: h, phoneNumberWithPlusHash: p };
              return ((a.kind !== "phone" || p) && (n == null || n(a.kind, v)), v);
            },
            (h) => {
              let p = { field: a.field, error: h };
              return (n == null || n(a.kind, p), p);
            },
          );
          return ((s[a.kind] = u), u);
        }),
      ).then((a) => {
        let c = Qt(a, t.passthrough, t.phoneNumberWithPlusHash);
        if (!a.some(({ hash: l }) => l) && !t.phoneNumberWithPlusHash) {
          let l = a.find(({ error: u }) => u !== void 0);
          if (l) throw l.error;
        }
        return c;
      });
    return { user: i, pending: d, pendingHashCounts: r, pendingHashPromises: s };
  }
  function ft(e) {
    let n = Ao(e);
    if (n)
      return Qt(
        n.identifiers.map(({ definition: t, value: i }) => ({ field: t.field, hash: i.hash })),
        n.passthrough,
        n.phoneNumberWithPlusHash,
      );
  }
  var g = {
      consent: null,
      initialized: !1,
      userConfigHashingPending: !1,
      pixelId: void 0,
      endpoint: void 0,
      config: {},
      clickId: void 0,
      explicitClickId: void 0,
      nativeClickId: void 0,
      shoppingCookieRevoked: !1,
      browserRef: void 0,
    },
    me = [],
    $e = new Map();
  function ca() {
    return {
      flushSchedulerInterval: null,
      firstPendingEventAtMs: null,
      lastPendingEventAtMs: null,
      nextFlushRetryAtMs: null,
      consecutiveFlushFailures: 0,
      activeFetchRequest: null,
      credentiallessEventsInFlight: new Set(),
    };
  }
  function q(e) {
    return e !== void 0 ? $e.get(e) : $e.values().next().value;
  }
  function K() {
    return Array.from($e.values());
  }
  function wo(e) {
    let n = $e.get(e);
    if (n) return n;
    let t = $e.size === 0,
      i = {
        pixelId: e,
        sdkInitQueued: !1,
        config: t ? g.config : { pixelId: e },
        pendingEvents: t ? me : [],
        userConfigHashingPending: !1,
        userHashingPendingCounts: {},
        userConfigUpdateRevision: 0,
        transport: ca(),
      };
    i.config.pixelId = e;
    for (let o of i.pendingEvents) wn(o, e);
    return ($e.set(e, i), i);
  }
  function wn(e, n) {
    var t;
    e.testSessionContext !== void 0 &&
      ((e.testSessionId =
        ((t = e.testSessionContext) == null ? void 0 : t.pixelId) === n
          ? e.testSessionContext.testSessionId
          : null),
      delete e.testSessionContext);
  }
  function To() {
    $e.clear();
  }
  function T() {
    return g.consent !== !1;
  }
  function Ro() {
    return typeof globalThis != "undefined"
      ? globalThis
      : typeof window != "undefined"
        ? window
        : null;
  }
  function G() {
    return typeof window != "undefined" && typeof document != "undefined";
  }
  function V(e, ...n) {
    var t;
    (t = e.config) != null && t.debug && console.debug("[oaiq]", ...n);
  }
  var No = new Set();
  function Do(e, n) {
    if (typeof console == "undefined" || typeof console.warn != "function") return;
    let t = (n == null ? void 0 : n.details) === !0,
      i =
        typeof e.eventName == "string"
          ? e.eventName
          : e.eventName == null
            ? null
            : `<${typeof e.eventName}>`,
      o = JSON.stringify([e.command, i, e.issues, t]);
    if (No.has(o)) return;
    No.add(o);
    let r = e.command === "measure" ? "validation failed; event dropped" : "validation warning";
    if (t) {
      console.warn("[oaiq]", r, e);
      return;
    }
    console.warn("[oaiq]", r);
  }
  var Oo = new Set();
  function U(e, n, t, i) {
    var r;
    if (
      ((r = i == null ? void 0 : i.debug) != null ? r : g.config.debug === !0) &&
      !Oo.has(e) &&
      (Oo.add(e), typeof console != "undefined" && typeof console.warn == "function")
    ) {
      let s = Object.assign({}, t != null ? t : {}, n !== void 0 ? { error: n } : {});
      console.warn("[oaiq]", e, s);
    }
  }
  function J() {
    return typeof crypto != "undefined" && typeof crypto.randomUUID == "function"
      ? crypto.randomUUID()
      : `oaiq_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
  }
  function un() {
    return typeof performance != "undefined" && typeof performance.now == "function"
      ? performance.now()
      : Date.now();
  }
  var ei = new Map();
  function Tn(e, n = !0) {
    var t;
    try {
      let i = ((t = window.location) == null ? void 0 : t.protocol) === "https:";
      return (
        (document.cookie = `${e}; SameSite=Lax${i ? "; Secure" : ""}`),
        i && n && (document.cookie = `${e}; SameSite=None; Secure`),
        !0
      );
    } catch (i) {
      return (U("cookie_write_failed", i), !1);
    }
  }
  function he(e) {
    if (!G()) return;
    let n;
    try {
      n = document.cookie;
    } catch (i) {
      U("cookie_read_failed", i, { cookie_name: e });
      return;
    }
    let t = n ? n.split("; ") : [];
    for (let i of t) {
      let [o, ...r] = i.split("=");
      if (o === e) {
        let s = r.join("=");
        try {
          return decodeURIComponent(s);
        } catch (d) {
          return (U("cookie_decode_failed", d, { cookie_name: e }), s);
        }
      }
    }
  }
  function Fo(e) {
    return e ? (e.includes(":") ? !0 : /^(\d{1,3}\.){3}\d{1,3}$/.test(e)) : !1;
  }
  function ua() {
    var o, r, s;
    if (!G()) return;
    let e =
      (s =
        (r = (o = window.location) == null ? void 0 : o.hostname) == null
          ? void 0
          : r.toLowerCase()) != null
        ? s
        : "";
    if (!e || e === "localhost" || Fo(e)) return;
    let n = e.split(".").filter(Boolean);
    if (n.length < 2) return;
    let t = "__oaiq_domain_probe",
      i = "1";
    for (let d = 2; d <= n.length; d += 1) {
      let a = n.slice(n.length - d).join("."),
        c = [`${t}=${i}`, "Path=/", "Max-Age=60", `Domain=${a}`].join("; ");
      if (!Tn(c)) return;
      if (he(t) === i) return (Tn(`${t}=; Path=/; Max-Age=0; Domain=${a}`), a);
    }
  }
  function fa() {
    var t, i, o;
    let e =
      G() &&
      (o =
        (i = (t = window.location) == null ? void 0 : t.hostname) == null
          ? void 0
          : i.toLowerCase()) != null
        ? o
        : "";
    if (ei.has(e)) return ei.get(e);
    let n = ua();
    return (ei.set(e, n), n);
  }
  function ie(e, n, t, i = "site") {
    if (!G()) return !1;
    let o = i === "site" ? fa() : void 0,
      r = o ? `; Domain=${o}` : "",
      s = [`${e}=${encodeURIComponent(n)}`, "Path=/", `Max-Age=${Math.max(0, Math.floor(t))}`].join(
        "; ",
      );
    return Tn(`${s}${r}`, i === "site");
  }
  function Nn(e) {
    var o, r, s;
    if (!G()) return;
    let n = `${e}=; Path=/; Max-Age=0`;
    Tn(n);
    let t =
      (s =
        (r = (o = window.location) == null ? void 0 : o.hostname) == null
          ? void 0
          : r.toLowerCase()) != null
        ? s
        : "";
    if (!t || t === "localhost" || Fo(t)) return;
    let i = t.split(".").filter(Boolean);
    for (let d = 2; d <= i.length; d += 1) {
      let a = i.slice(i.length - d).join(".");
      Tn(`${n}; Domain=${a}`);
    }
  }
  function oe(e) {
    if (typeof e != "string" || e.trim().length === 0) return !1;
    try {
      return (encodeURIComponent(e), !0);
    } catch (n) {
      return !1;
    }
  }
  function fn() {
    var t, i;
    if (g.explicitClickId !== void 0) return g.explicitClickId;
    if (!G()) return;
    let e = (i = (t = window.location) == null ? void 0 : t.search) != null ? i : "",
      n = new URLSearchParams(e).get($t);
    return oe(n) ? n : void 0;
  }
  function lt(e) {
    let n = fn();
    if (n !== void 0)
      return (
        n !== g.nativeClickId && (g.nativeClickId = void 0),
        g.explicitClickId === void 0 &&
          (ie(fe, n, 30 * 86400),
          V(g, "captured click id from query param", { param: $t, cookieName: fe })),
        n
      );
    if (g.nativeClickId !== void 0) return g.nativeClickId;
    let t = he(fe);
    return oe(t) ? (V(g, "using stored click id from cookie", { cookieName: fe }), t) : e;
  }
  function Lo() {
    he(fe) !== void 0 && ie(fe, "", 0);
  }
  var ni = "true",
    ti = "false";
  function Ho(e) {
    return e === ni ? !0 : e === ti ? !1 : null;
  }
  function xo() {
    var e;
    if (!G()) return null;
    try {
      return (e = window.localStorage) != null ? e : null;
    } catch (n) {
      return (U("consent_local_storage_unavailable", n), null);
    }
  }
  function la() {
    let e = xo();
    if (!e) return null;
    try {
      return Ho(e.getItem(Mn));
    } catch (n) {
      return (U("consent_local_storage_read_failed", n), null);
    }
  }
  function pa(e) {
    let n = xo();
    if (n)
      try {
        n.setItem(Mn, e ? ni : ti);
      } catch (t) {
        U("consent_local_storage_write_failed", t);
      }
  }
  function H() {
    if (!G()) return null;
    let e = la();
    if (e === !1) return !1;
    let n = Ho(he(Wt));
    return n === !1 ? !1 : e === !0 || n === !0 ? !0 : null;
  }
  function Uo(e) {
    G() && (pa(e), ie(Wt, e ? ni : ti, 720 * 60 * 60));
  }
  var ln = new WeakMap(),
    We = new WeakMap(),
    oi = new WeakMap(),
    ii = new WeakMap();
  function Bo(e) {
    return typeof window != "undefined" && e.length > 0 && ln.has(window);
  }
  function qo() {
    if (
      typeof document == "undefined" ||
      document.referrer !== "android-app://com.openai.chatgpt/" ||
      typeof window == "undefined"
    )
      return !1;
    let e = oi.get(window);
    return e !== void 0 && performance.now() - e.installedAtMs < 4e3;
  }
  function Me(e = !1) {
    if (typeof window == "undefined") return;
    let n = We.get(window);
    n && (clearTimeout(n.timeout), n.port.close(), We.delete(window));
    let t = ln.get(window);
    if ((ln.delete(window), !!t)) {
      if (e)
        try {
          t.port.postMessage(
            JSON.stringify(Object.assign({}, t.binding, { kind: "consent_revoked" })),
          );
        } catch (i) {}
      for (let i of t.pending.values()) i(!1);
      t.port.close();
    }
  }
  function Vo(e, n = "android-app://chatgpt.com") {
    var c;
    if (typeof performance == "undefined" || !Number.isFinite(performance.timeOrigin))
      return () => {};
    let t = window;
    (c = ii.get(t)) == null || c();
    let i = oi.get(t);
    i ||
      ((i = {
        id: J(),
        startedAtMs: Math.floor(performance.timeOrigin),
        installedAtMs: performance.now(),
      }),
      oi.set(t, i));
    let o = i,
      r = () => (H() === !1 && e(), T()),
      s = (l) => {
        var p;
        if (l.origin !== n || !((p = l.ports) != null && p[0])) return;
        if (!r()) {
          l.ports[0].close();
          return;
        }
        Me();
        let u = l.ports[0],
          h = setTimeout(() => {
            var v;
            ((v = We.get(t)) == null ? void 0 : v.port) === u && Me();
          }, 1e4);
        (We.set(t, { port: u, timeout: h }),
          (u.onmessage = (v) => {
            var E;
            if (((E = We.get(t)) == null ? void 0 : E.port) !== u || !r()) return;
            let f;
            try {
              f = JSON.parse(v.data);
            } catch (k) {
              Me();
              return;
            }
            if (
              (f == null ? void 0 : f.version) !== 1 ||
              f.kind !== "hello" ||
              !Number.isSafeInteger(f.generation) ||
              f.generation < 0 ||
              ![f.visitId, f.nonce].every(
                (k) => typeof k == "string" && k.length > 0 && k.length <= 256,
              )
            ) {
              Me();
              return;
            }
            let m = Object.assign({}, f, { documentId: o.id });
            ((u.onmessage = (k) => {
              var w;
              if (((w = We.get(t)) == null ? void 0 : w.port) !== u || !r()) return;
              let S;
              try {
                S = JSON.parse(k.data);
              } catch (_) {
                return;
              }
              if (
                (S == null ? void 0 : S.kind) !== "bound" ||
                S.version !== 1 ||
                S.visitId !== f.visitId ||
                S.nonce !== f.nonce ||
                S.generation !== f.generation ||
                S.documentId !== o.id
              )
                return;
              (clearTimeout(h), We.delete(t));
              let P = { binding: m, port: u, pending: new Map() };
              (ln.set(t, P),
                (u.onmessage = (_) => {
                  let y;
                  try {
                    y = JSON.parse(_.data);
                  } catch (F) {
                    return;
                  }
                  if (
                    ln.get(t) !== P ||
                    (y == null ? void 0 : y.version) !== 1 ||
                    y.kind !== "accepted" ||
                    y.visitId !== f.visitId ||
                    y.nonce !== f.nonce ||
                    y.generation !== f.generation ||
                    y.documentId !== o.id
                  )
                    return;
                  let b = P.pending.get(y.requestId);
                  b && Number.isInteger(y.accepted_events) && b(y.accepted_events);
                }));
            }),
              u.postMessage(
                JSON.stringify(
                  Object.assign({}, m, {
                    kind: "hello_ack",
                    userAgent: navigator.userAgent,
                    documentStartedAtMs: o.startedAtMs,
                    sourceUrl: `${t.location.origin}${t.location.pathname}`,
                  }),
                ),
              ));
          }),
          (u.onmessageerror = () => Me()),
          u.start());
      },
      d = () => Me();
    (t.addEventListener("message", s), t.addEventListener("pagehide", d));
    let a = () => {
      (Me(),
        t.removeEventListener("message", s),
        t.removeEventListener("pagehide", d),
        ii.delete(t));
    };
    return (ii.set(t, a), a);
  }
  function zo(e, n, t) {
    let i = ln.get(window);
    if (!(!i || !e || !T()))
      return i.pending.size >= 4
        ? Promise.resolve(!1)
        : new Promise((o) => {
            let r = J(),
              s = setTimeout(() => d(!1), 2e3),
              d = (a) => {
                i.pending.delete(r) && (clearTimeout(s), o(a === t));
              };
            i.pending.set(r, d);
            try {
              i.port.postMessage(
                JSON.stringify(
                  Object.assign({}, i.binding, {
                    kind: "conversion",
                    requestId: r,
                    pixelId: e,
                    sdkVersion: ke,
                    body: n,
                    consent: !0,
                  }),
                ),
              );
            } catch (a) {
              d(!1);
            }
          });
  }
  var ga = 10,
    re;
  function On(e, n) {
    if (typeof e != "string") return;
    let t = e.trim();
    return t.length > 0 && t.length <= n && !/[\x00-\x1f\x7f]/.test(t) ? t : void 0;
  }
  function ma(e) {
    if (!Array.isArray(e) || e.length > ga) return;
    let n = [];
    for (let t of e) {
      if (!t || typeof t != "object" || Array.isArray(t)) continue;
      let i = On(t.brand, 64),
        o = On(t.version, 32);
      i && o && n.push({ brand: i, version: o });
    }
    return n.length ? n : void 0;
  }
  function ai() {
    if (re || H() === !1) return;
    let e = { cancel: () => {} };
    re = e;
    try {
      if (typeof navigator == "undefined") return;
      let n = navigator.userAgentData;
      if (typeof (n == null ? void 0 : n.getHighEntropyValues) != "function") return;
      let t;
      e.pending = new Promise((r) => {
        t = r;
      });
      let i = (r) => {
          e.pending && (clearTimeout(o), H() !== !1 && (e.hints = r), (e.pending = void 0), t());
        },
        o = setTimeout(() => i(), 250);
      ((e.cancel = () => i()),
        n
          .getHighEntropyValues(["model", "platformVersion", "fullVersionList"])
          .then((r) => {
            let s = {
              model: On(r == null ? void 0 : r.model, 128),
              platform: On(r == null ? void 0 : r.platform, 32),
              platform_version: On(r == null ? void 0 : r.platformVersion, 32),
              full_version_list: ma(r == null ? void 0 : r.fullVersionList),
            };
            i(s.model || s.platform || s.platform_version || s.full_version_list ? s : void 0);
          })
          .catch(() => i()));
    } catch (n) {
      e.cancel();
    }
  }
  function Ko() {
    return re == null ? void 0 : re.pending;
  }
  function jo() {
    let e = re == null ? void 0 : re.hints;
    if (!e) return;
    let n = ge({}, e);
    return (
      e.full_version_list && (n.full_version_list = e.full_version_list.map((t) => ge({}, t))),
      n
    );
  }
  function di() {
    (re == null || re.cancel(), (re = void 0));
  }
  var ci =
      /(?:^|[^a-z0-9])(?:(?:u?e[\s_-]*mail(?:[\s_-]*address)?|mail[\s_-]*address)[0-9]*|メールアドレス|이메일)(?:$|[^a-z0-9])/i,
    ui =
      /phone|mobile|contact[\s_-]*number|(?:^|[^a-z0-9])(?:cell|tel|電話(?:番号)?|휴대폰|전화번호)(?:$|[^a-z0-9])/i,
    Go = /(?:^|[^a-z0-9])(?:country(?:[\s_-]*code)?|countries|país|国家)(?:$|[^a-z0-9])/i,
    $o = /(?:^|[^a-z0-9])(?:city|town|locality)(?:$|[^a-z0-9])/i,
    Wo = /(?:^|[^a-z0-9])(?:state|region|province)(?:$|[^a-z0-9])/i,
    fi =
      /(?:^|[^a-z0-9])(?:zip|zipcode|zip[\s_-]*code|(?:shipping|billing|postal)[\s_-]+pin[\s_-]*code|p[\s_-]*code|z[\s_-]*code|postal(?![\s_-]*address)(?:[\s_-]*code)?|post[\s_-]*code|postcode)(?:$|[^a-z0-9])/i,
    Yo =
      /^(?:address|(?:(?:customer[\s_-]+)?(?:full|street|shipping|billing|delivery|home)|customer)[\s_-]+address)$/i,
    pt =
      /(?:^|[^a-z0-9])(?:phone|dial(?:ing)?|store|merchant|shop|organization|locale|consent)(?:$|[^a-z0-9])/i,
    li = {
      firstName: ["firstname", "fn", "fname", "givenname", "forename"],
      lastName: ["lastname", "ln", "lname", "surname", "familyname"],
    },
    Qo = /[!"#$%&'()*+,\-./:;<=>?@ \[\\\]^_`{|}~\s]+/,
    Xo =
      /^(?:full[\s_-]*name|customer[\s_-]*name|your[\s_-]*name|billing[\s_-]*name|shipping[\s_-]*name|name[\s_-]*first[\s_-]*last|first[\s_-]*last[\s_-]*name)$/i,
    gt =
      /(?:^|[^a-z0-9])(?:cc|card(?:holder)?|credit[\s_-]*card|pay(?:ment)?|security)(?:$|[^a-z0-9])/i,
    _e =
      /(?:^|[^a-z0-9])(?:password|passwd|passcode|pass[\s_-]*code|one[\s_-]*time[\s_-]*(?:code|password|passcode)|(?:verification|security|recovery)[\s_-]*code|otp|cvv|cvc|cvn|csc|credit[\s_-]*card(?![\s_-]*(?:holder[\s_-]*)?(?:(?:first|given|last|family)[\s_-]*)?name$)|card[\s_-]*(?:number|security|verification)|cc[\s_-]*(?:number|exp|csc)|social[\s_-]*security|ssn|date[\s_-]*of[\s_-]*birth|birth[\s_-]*date|dob|court(?:[\s_-]*(?:date|name|case))?|case[\s_-]*(?:description|details|type)|medical[\s_-]*(?:record|history)|diagnosis|offen[cs]e)(?:$|[^a-z0-9])/i,
    Ae =
      /(?:^|[^a-z0-9])(?:gift[\s_-]*recipient|recipient|invitee?|donor|beneficiary|third[\s_-]*party|customer[\s_-]*service|support|referr(?:al|er|ed)|seller|organizer|affiliate|friend|sku)s?(?:$|[^a-z0-9])/i,
    pi = /(?:^|[^a-z0-9])products?(?:$|[^a-z0-9])/i,
    Rn = /(?:^|[^a-z0-9])(?:confirm(?:ation|ed)?|re[\s_-]*enter|verify)(?:$|[^a-z0-9])/i,
    mt = /(?:^|[^a-z0-9])(?:account|profile|customer|order[\s_-]*confirmation)(?:$|[^a-z0-9])/i,
    Dn =
      /(?:^|[^a-z0-9])(?:(?:company|business)[\s_-]*(?:contact|support|email|phone)|contact[\s_-]*us)(?:$|[^a-z0-9])/i,
    Jo = /^[a-z_$][a-z0-9_$]{0,63}$/i,
    Zo = [
      '[aria-label*="account" i]',
      '[aria-label*="profile" i]',
      '[aria-label*="customer" i]',
      '[aria-label*="order confirmation" i]',
      '[id*="account" i]',
      '[class*="account" i]',
      '[id*="profile" i]',
      '[class*="profile" i]',
      '[id*="customer" i]',
      '[class*="customer" i]',
      '[id*="order-confirmation" i]',
      '[class*="order-confirmation" i]',
      '[id*="order_confirmation" i]',
      '[class*="order_confirmation" i]',
      "[data-account]",
      "[data-profile]",
      "section[aria-labelledby]",
      "article[aria-labelledby]",
      "main[aria-labelledby]",
      '[role="region"][aria-labelledby]',
    ].join(", "),
    er = 'h1, h2, h3, h4, h5, h6, [role="heading"]',
    gi = "[id], [class], [name], [aria-label], [aria-labelledby], [itemprop], [data-bind]",
    nr = "dt, th, label, span, p",
    mi = new Set([
      "current-password",
      "new-password",
      "one-time-code",
      "cc-name",
      "cc-given-name",
      "cc-family-name",
      "cc-additional-name",
      "cc-number",
      "cc-exp",
      "cc-exp-month",
      "cc-exp-year",
      "cc-csc",
      "cc-type",
      "transaction-currency",
      "transaction-amount",
    ]),
    tr = new Set(["home", "work", "mobile", "fax", "pager"]);
  function ir(e, n, t, i) {
    (n == null ? void 0 : n.leadingPlusHash) === e ? i.push(e) : t.push(e);
  }
  function or(e, n, t, i) {
    var s, d;
    let o = (s = n == null ? void 0 : n.digitsHash) != null ? s : e[0],
      r = (d = n == null ? void 0 : n.leadingPlusHash) != null ? d : e[1];
    (o && t.push(o), r && r !== o && i.push(r));
  }
  var zn = new Set(["input", "select", "textarea"]),
    Ln = 2,
    gr = 15,
    mr = 8,
    mn = 256,
    ha = 20,
    _a = 15,
    Kn = 100,
    rr = 4,
    ya = 12,
    Ne = 5,
    va = 30,
    Ea = 60,
    Sa = 15,
    sr = 4,
    ar = 'button, input[type="submit"], input[type="image"], [role="button"]',
    Ca = {
      email: ["email"],
      phone: ["tel", "tel-national", "tel-local"],
      firstName: ["given-name", "name"],
      lastName: ["family-name", "name"],
      country: ["country", "country-name"],
      city: ["address-level2", "address-level3"],
      region: ["address-level1"],
      postalCode: ["postal-code"],
    },
    D = ["form", "js", "html"],
    ba = ["email", "phone", "firstName", "lastName"],
    Se = ct.map(({ kind: e }) => e),
    Ia = new Set(["firstName", "lastName", "country", "city", "region", "postalCode"]),
    ka = ["email", "phone"],
    _i = ["email", "phone"],
    Pa = ["email", "phone", "country", "city", "region", "postalCode"],
    Ye = ["email", "phone"],
    Ma = new Map(ct.map((e) => [e.kind, e])),
    le = new Map(),
    De,
    Te,
    Et,
    St;
  function jn(e) {
    let n = Ma.get(e);
    if (!n) throw new Error(`Unsupported automatic matching identity: ${e}`);
    return n;
  }
  function Le(e) {
    let n = {};
    for (let t of Se) n[t] = e(t);
    return n;
  }
  var _t;
  function ee(e) {
    return e === "firstName" || e === "lastName";
  }
  var Ct = ["country", "city", "region", "postalCode"];
  function x(e) {
    return Ct.includes(e);
  }
  function hr(e) {
    return new Set(e.filter(({ kind: t }) => t === "country").map(({ value: t }) => t)).size > 1;
  }
  function bt(e) {
    var i;
    let n = new Map();
    for (let o of e) {
      if (!x(o.kind) || !o.geographyBundle) continue;
      let r = (i = n.get(o.geographyBundle)) != null ? i : [];
      (r.push(o), n.set(o.geographyBundle, r));
    }
    let t = new Set();
    for (let [o, r] of n) hr(r.map(({ kind: s, raw: d }) => ({ kind: s, value: d }))) && t.add(o);
    return e.filter(
      (o) => !x(o.kind) || (o.geographyBundle !== void 0 && !t.has(o.geographyBundle)),
    );
  }
  function Aa(e) {
    var i;
    let n = new Map();
    for (let o of e) {
      if (!x(o.kind) || !o.geographyBundle) continue;
      let r = (i = n.get(o.geographyBundle)) != null ? i : [];
      (r.push(o), n.set(o.geographyBundle, r));
    }
    let t = new Set();
    for (let [o, r] of n)
      hr(r.map(({ kind: s, normalized: d }) => ({ kind: s, value: d }))) && t.add(o);
    return e.filter(
      (o) => !x(o.kind) || (o.geographyBundle !== void 0 && !t.has(o.geographyBundle)),
    );
  }
  function Pt(e) {
    return e === "email" || e === "phone" || ee(e);
  }
  function bi(e, n) {
    var t, i;
    return Pt(n) && (i = (t = q(e)) == null ? void 0 : t.userHashingPendingCounts[n]) != null
      ? i
      : 0;
  }
  function _r() {
    return { js: [], form: [], html: [] };
  }
  function yr(e) {
    var n;
    return (n = e != null ? e : g.pixelId) != null ? n : le.keys().next().value;
  }
  function Z(e) {
    let n = yr(e);
    return n === void 0 ? void 0 : le.get(n);
  }
  function wa(e) {
    let n = yr(e);
    if (n === void 0) return;
    let t = le.get(n);
    return (
      t ||
        ((t = {
          pixelId: n,
          active: !1,
          candidatesBySource: _r(),
          ignoredFingerprints: Le(() => new Set()),
          ignoredMerchantHashes: {},
          excludedNameOwners: new WeakSet(),
          pendingEvidenceRetries: new Map(),
          pendingFormRetries: new Map(),
          stateGeneration: 0,
          latestMatchingFormOwners: {},
          merchantPhoneProbeSources: new Map(),
          retryableMerchantPhoneProbes: new Set(),
          detachedMerchantPhoneProbeTasks: new Map(),
        }),
        le.set(n, t)),
      t
    );
  }
  function Fe() {
    for (let e of le.values()) if (e.active) return !0;
    return !1;
  }
  function Qe() {
    return Fe() ? (H() === !1 ? ($(), !1) : !0) : !1;
  }
  function ve(e) {
    return jn(e).maximum;
  }
  function yn(e, n) {
    var r;
    if (!Pt(n)) return [];
    let t = (r = q(e.pixelId)) == null ? void 0 : r.config.user,
      i = t == null ? void 0 : t[jn(n).field],
      o = n === "phone" ? [i, t == null ? void 0 : t.phone_number_with_plus_sha256] : [i];
    return Array.from(new Set(o.filter((s) => s !== void 0)));
  }
  function Q(e, n) {
    let t = yn(e, n);
    return t.length > 0 ? t.join(":") : void 0;
  }
  function Xe(e, n) {
    var o;
    if (n !== "phone") return;
    let t = yn(e, n);
    if (t.length !== 1) return;
    let i = t[0];
    return ((o = e.merchantPhoneSupplement) == null ? void 0 : o.merchantHashSignature) === i
      ? void 0
      : i;
  }
  function Ta(e, n, t, i = e.candidatesBySource[t]) {
    let o = D.indexOf(t);
    return D.slice(0, o + 1).some((r) =>
      (r === t ? i : e.candidatesBySource[r]).some((s) => s.task.merchantPhoneProbeSignature === n),
    );
  }
  function Mt(e, n, t, i) {
    for (let o of D)
      for (let r of e.candidatesBySource[o])
        if (
          r.task.kind === t &&
          r.task.merchantPhoneProbeSignature === n &&
          ye(r.task.fingerprint, i)
        )
          return r.task;
  }
  function hn(e, n, t, i, o, r = !1) {
    let s = de(t),
      d = D.indexOf(i),
      a = Ta(e, n, i, o),
      c = e.merchantPhoneProbeSources.has(s);
    return (
      !a &&
      (r || Er(e) < Ln) &&
      (c
        ? e.retryableMerchantPhoneProbes.has(s)
        : e.merchantPhoneProbeSources.size < Ln ||
          [...e.merchantPhoneProbeSources].some(([u, h]) => D.indexOf(h) > d && !vr(e, u)))
    );
  }
  function vr(e, n) {
    let t = e.detachedMerchantPhoneProbeTasks.get(n);
    return (t == null ? void 0 : t.pending) !== void 0
      ? !0
      : D.some((i) =>
          e.candidatesBySource[i].some(
            (o) =>
              o.task.pending !== void 0 &&
              de(o.task.fingerprint) === n &&
              o.task.merchantPhoneProbeSignature !== void 0 &&
              o.task.merchantPhoneProbeSignature === Q(e, "phone"),
          ),
        );
  }
  function Er(e) {
    let n = new Set();
    for (let t of D)
      for (let i of e.candidatesBySource[t])
        i.task.kind === "phone" && i.task.pending !== void 0 && n.add(i.task);
    for (let t of e.detachedMerchantPhoneProbeTasks.values()) t.pending !== void 0 && n.add(t);
    return n.size;
  }
  function Hn(e, n, t) {
    let i = de(n),
      o = e.merchantPhoneProbeSources.get(i),
      r = D.indexOf(t);
    if (o !== void 0) {
      (e.retryableMerchantPhoneProbes.delete(i),
        r < D.indexOf(o) && e.merchantPhoneProbeSources.set(i, t));
      return;
    }
    if (e.merchantPhoneProbeSources.size >= Ln) {
      let s,
        d = r;
      for (let [a, c] of e.merchantPhoneProbeSources) {
        let l = D.indexOf(c);
        l > d && !vr(e, a) && ((s = a), (d = l));
      }
      if (s === void 0) return;
      (e.merchantPhoneProbeSources.delete(s), e.retryableMerchantPhoneProbes.delete(s));
    }
    (e.merchantPhoneProbeSources.set(i, t), e.retryableMerchantPhoneProbes.delete(i));
  }
  function Ii(e, n, t) {
    let i = de(n),
      o = e.merchantPhoneProbeSources.get(i);
    o !== void 0 && D.indexOf(t) < D.indexOf(o) && e.merchantPhoneProbeSources.set(i, t);
  }
  function Na(e, n) {
    if (n.kind !== "phone") return;
    let t = de(n.fingerprint);
    if (e.merchantPhoneProbeSources.has(t)) {
      for (let i of D)
        if (e.candidatesBySource[i].some((o) => o.task === n)) {
          e.merchantPhoneProbeSources.set(t, i);
          return;
        }
    }
  }
  function ki(e, n) {
    let t = n === "phone" ? Q(e, n) : void 0,
      i = e.merchantPhoneSupplement,
      o = n === "phone" && i && i.merchantHashSignature === Q(e, n) ? i.task : void 0,
      r = new Set(),
      s = ve(n) - (yn(e, n).length > 0 ? 1 : 0) - bi(e.pixelId, n);
    for (let d of D)
      for (let a of e.candidatesBySource[d])
        a.task.kind === n &&
          (t === void 0 || a.task.merchantPhoneProbeSignature !== t) &&
          a.task !== o &&
          !r.has(a.task) &&
          (r.add(a.task), (s -= 1));
    return Math.max(0, s);
  }
  function Sr(e) {
    var t;
    let n = (t = e.getAttribute("autocomplete")) == null ? void 0 : t.trim().toLowerCase();
    return n ? n.split(/\s+/) : [];
  }
  function Ee(e, n) {
    var i, o, r;
    let t = 0;
    return (
      (i = e[t]) != null && i.startsWith("section-") && e[t] !== "section-" && (t += 1),
      (e[t] === "shipping" || e[t] === "billing") && (t += 1),
      tr.has((o = e[t]) != null ? o : "") && (t += 1),
      Ca[n].includes((r = e[t]) != null ? r : "")
        ? ((t += 1), e[t] === "webauthn" && (t += 1), t === e.length)
        : !1
    );
  }
  function B(e) {
    return typeof e != "string"
      ? ""
      : e
          .slice(0, mn)
          .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
          .toLowerCase();
  }
  function Pi(e) {
    var t, i, o;
    let n = [];
    try {
      let r = e.labels;
      if (r)
        for (let a = 0; a < r.length && a < sr; a += 1) {
          let c = (t = r[a]) == null ? void 0 : t.textContent;
          typeof c == "string" && n.push(c);
        }
      let s = e.getAttribute("aria-labelledby"),
        d = (i = e.ownerDocument) != null ? i : typeof document == "undefined" ? void 0 : document;
      if (s && typeof (d == null ? void 0 : d.getElementById) == "function") {
        let a = s.trim().split(/\s+/).slice(0, sr);
        for (let c of a) {
          let l = (o = d.getElementById(c)) == null ? void 0 : o.textContent;
          typeof l == "string" && n.push(l);
        }
      }
    } catch (r) {
      return;
    }
    return n;
  }
  function Oa(e, n) {
    let t = Pi(e);
    if (!t) return;
    let i = [
      e.name || e.getAttribute("name"),
      e.id || e.getAttribute("id"),
      e.getAttribute("aria-label"),
      e.getAttribute("placeholder"),
      ...t,
    ];
    if (
      !i.some((o) => typeof o == "string" && o.length > mn) &&
      !(
        n === "hidden" &&
        i.slice(0, 2).some((o) => typeof o == "string" && o.trim().toLowerCase() === "state")
      )
    )
      return i.map(B);
  }
  function xn(e, n = !0) {
    var t;
    try {
      let i = e.type.toLowerCase(),
        o = Oa(e, i),
        r = n && o !== void 0 ? e.value : void 0;
      return {
        input: e,
        tagName: e.tagName.toLowerCase(),
        type: i,
        value: r,
        autocomplete: Sr(e),
        hints: o,
        inputMode: (t = e.getAttribute("inputmode")) == null ? void 0 : t.trim().toLowerCase(),
      };
    } catch (i) {
      return;
    }
  }
  function At(e) {
    let { autocomplete: n, hints: t } = e;
    return t !== void 0 && !n.some((i) => mi.has(i)) && !t.some((i) => Ae.test(i));
  }
  function Cr(e) {
    return e.split(Qo).filter(Boolean);
  }
  function Fn(e, n) {
    let i = Cr(e).join("");
    return li[n].includes(i);
  }
  function It(e, n) {
    let t = Cr(e);
    if (t.length < 2 || (t[0] !== "billing" && t[0] !== "shipping")) return !1;
    let i = t.slice(1).join("");
    return i === "name" || li[n].includes(i);
  }
  function Mi(e) {
    return (
      !_n(e) && (Fn(e, "firstName") || Fn(e, "lastName") || It(e, "firstName") || It(e, "lastName"))
    );
  }
  function _n(e) {
    return Xo.test(e.trim());
  }
  function br(e) {
    return e !== void 0 && e.some(_n) && !e.some(Mi);
  }
  function Un(e) {
    var t, i;
    return (
      (Ee(e.autocomplete, "firstName") && Ee(e.autocomplete, "lastName")) ||
      br(e.hints) ||
      (e.input.form != null &&
        !!((t = e.hints) != null && t.includes("name")) &&
        !((i = e.hints) != null && i.some(Mi)))
    );
  }
  function Ir(e) {
    return Yo.test(e.trim());
  }
  function kr(e) {
    return e.slice(0, 2).some((n) => pt.test(n));
  }
  function Gn(e, n) {
    if (x(n) && pt.test(e)) return !1;
    switch (n) {
      case "email":
        return ci.test(e);
      case "phone":
        return ui.test(e);
      case "firstName":
        return _n(e) || (Fn(e, "firstName") && !Fn(e, "lastName"));
      case "lastName":
        return Fn(e, "lastName") || _n(e);
      case "country":
        return Go.test(e);
      case "city":
        return $o.test(e);
      case "region":
        return Wo.test(e);
      case "postalCode":
        return fi.test(e);
    }
  }
  function wt(e, n, t = !1) {
    if (typeof e != "string") return;
    if (!t || !ee(n)) return e;
    let i = e.trim().split(/\s+/);
    return n === "firstName" ? i[0] : i.slice(1).join(" ") || void 0;
  }
  function Ra(e) {
    let { tagName: n, type: t, autocomplete: i } = e;
    if (!zn.has(n) || !At(e) || (n === "input" && t !== "email" && t !== "text" && t !== "hidden"))
      return !1;
    let { hints: o } = e;
    return t === "hidden" && o.some((s) => _e.test(s))
      ? !1
      : Wn(e)
        ? !0
        : !(
            t === "hidden" ||
            o.some((s) => _e.test(s)) ||
            n !== "input" ||
            i.length > 1 ||
            (i.length === 1 && i[0] !== "on" && i[0] !== "off")
          );
  }
  function Da(e) {
    var s;
    let { tagName: n, type: t, autocomplete: i, inputMode: o } = e,
      r = Ee(i, "postalCode") || !!((s = e.hints) != null && s.some((d) => fi.test(d)));
    return !zn.has(n) ||
      (n === "input" && t !== "tel" && t !== "text" && t !== "hidden") ||
      !At(e) ||
      e.hints.some((d) => _e.test(d)) ||
      r
      ? !1
      : t === "tel" || Ee(i, "phone") || o === "tel" || e.hints.some((d) => ui.test(d));
  }
  function dr(e, n) {
    let { tagName: t, type: i, autocomplete: o } = e;
    return e.input.form == null ||
      !zn.has(t) ||
      (t === "input" && i !== "text" && i !== "hidden") ||
      !At(e) ||
      o.some((r) => r.startsWith("cc-")) ||
      e.hints.some((r) => _e.test(r) || gt.test(r))
      ? !1
      : Ee(o, n) || e.hints.includes("name") || e.hints.some((r) => Gn(r, n) || It(r, n));
  }
  function ht(e, n) {
    var r;
    if (e.autocomplete.includes("street-address") || ((r = e.hints) != null && r.some(Ir)))
      return !1;
    let { tagName: t, type: i, autocomplete: o } = e;
    return (
      zn.has(t) &&
      (t !== "input" ||
        i === "text" ||
        i === "hidden" ||
        i === "tel" ||
        (n === "postalCode" && i === "number")) &&
      At(e) &&
      !e.hints.some((s) => _e.test(s)) &&
      (Ee(o, n) || (!kr(e.hints) && e.hints.some((s) => Gn(s, n))))
    );
  }
  var Ai = {
    email: Ra,
    phone: Da,
    firstName: (e) => dr(e, "firstName"),
    lastName: (e) => dr(e, "lastName"),
    country: (e) => ht(e, "country"),
    city: (e) => ht(e, "city"),
    region: (e) => ht(e, "region"),
    postalCode: (e) => ht(e, "postalCode"),
  };
  function Fa(e) {
    return Se.filter((n) => Ee(e.autocomplete, n));
  }
  function La(e, n) {
    return n.length === 2 && n.includes("firstName") && n.includes("lastName") && Un(e);
  }
  function $n(e) {
    let n = Se.filter((r) => Ai[r](e)),
      t = new Set(n),
      i = Fa(e);
    if (i.length > 0) return i.filter((r) => t.has(r));
    let o = n.filter((r) => Ia.has(r));
    return o.length > 1 && !La(e, o) ? [] : n;
  }
  function Wn(e) {
    let { type: n, autocomplete: t, hints: i, inputMode: o } = e;
    return (
      n === "email" ||
      Ee(t, "email") ||
      o === "email" ||
      t.includes("username") ||
      !!(i != null && i.some((r) => ci.test(r)))
    );
  }
  function Bn(e) {
    var n;
    return !!((n = e.hints) != null && n.some((t) => Rn.test(t)));
  }
  function yi(e, n) {
    return Ai[n](e) && !Bn(e) && (n !== "email" || Wn(e));
  }
  function Pr(e, n = "") {
    let t = e;
    return [
      B(n),
      B(t.id),
      B(t.name),
      B(typeof t.getAttribute == "function" ? t.getAttribute("aria-label") : void 0),
    ];
  }
  function wi(e, n = "") {
    return Pr(e, n).some((t) => Ae.test(t));
  }
  function Ha(e, n = "") {
    return Pr(e, n).some((t) => gt.test(t));
  }
  function Mr(e, n, t) {
    return (
      (t.inferredNameExclusion || Ha(n, t.intent)) && e.excludedNameOwners.add(n),
      e.excludedNameOwners.has(n)
    );
  }
  function Ar(e, n) {
    var t;
    return (
      (Ee(e.autocomplete, n) && e.autocomplete.some((i) => i === "billing" || i === "shipping")) ||
      !!((t = e.hints) != null && t.some((i) => It(i, n)))
    );
  }
  function xa(e) {
    return Bn(e) ? 0 : Wn(e) ? 2 : 1;
  }
  function wr(e) {
    return Ee(e.autocomplete, "city") && e.autocomplete.includes("address-level2");
  }
  function pn(e) {
    let n = 2166136261,
      t = 2246822507;
    for (let i = 0; i < e.length; i += 1) {
      let o = e.charCodeAt(i);
      ((n = Math.imul(n ^ o, 16777619)), (t = Math.imul(t ^ o, 3266489909)));
    }
    return { primary: n >>> 0, secondary: t >>> 0, length: e.length };
  }
  function ye(e, n) {
    return e.primary === n.primary && e.secondary === n.secondary && e.length === n.length;
  }
  function Y(e, n) {
    if (!e || typeof e != "object" || Array.isArray(e)) return;
    let t = Object.getOwnPropertyDescriptor(e, n);
    return t && "value" in t ? t.value : void 0;
  }
  function Tr(e, n, t, i) {
    if (typeof e != "string") return;
    let o = jn(t).normalize(e);
    return o
      ? Object.assign({ source: n, kind: t, raw: o }, x(t) && i ? { geographyBundle: i } : {})
      : void 0;
  }
  function Nr(e, n, t, i, o) {
    let r = Tr(n, t, i, o);
    r && e.push(r);
  }
  function gn(e, n = ka, t) {
    let i = Y(e, "event");
    if (i !== void 0 && (typeof i != "string" || i.length === 0 || i.length > mn)) return [];
    let o = [],
      r = [{ value: e, suppressGeography: !1 }],
      s = new WeakSet(),
      d = Kn;
    for (let a = 0; a < r.length && d > 0; a += 1) {
      let { value: c, suppressGeography: l } = r[a];
      if (!c || typeof c != "object" || Array.isArray(c) || s.has(c)) continue;
      s.add(c);
      let u;
      try {
        u = Object.getOwnPropertyNames(c);
        let p = Y(c, "role");
        if (typeof p == "string" && (Ae.test(B(p)) || pi.test(B(p)))) continue;
      } catch (p) {
        continue;
      }
      let h = u.some((p) => Mi(B(p)));
      for (let p of u) {
        if (d-- === 0) return bt(o);
        let v = B(p);
        if (p === "event" || _e.test(v) || Ae.test(v) || pi.test(v)) continue;
        let f;
        try {
          f = Y(c, p);
        } catch (E) {
          continue;
        }
        let m = n.filter((E) => (!x(E) || (!l && v.trim() !== "state")) && Gn(v, E));
        if (m.length > 0) {
          let E = _n(v);
          if (E && h) continue;
          for (let k of m) Nr(o, wt(f, k, E), "js", k, t != null ? t : c);
        } else
          f && typeof f == "object" && r.push({ value: f, suppressGeography: l || pt.test(v) });
      }
    }
    return bt(o);
  }
  function Ua(e) {
    if (!Array.isArray(e)) return [];
    let n = Math.max(0, e.length - Kn),
      t = [];
    for (let i = e.length - 1; i >= n; i -= 1) t.push(...gn(e[i]));
    return bt(t);
  }
  function Ba(e) {
    if (!Array.isArray(e)) return [];
    let n = [],
      t = Math.max(0, e.length - Kn);
    for (let i = e.length - 1; i >= t; i -= 1) {
      let o = e[i];
      Array.isArray(o) && o[0] === "identify" && n.push(...gn(o[1], _i));
    }
    return n;
  }
  function cr(e, n) {
    if (typeof n != "function") return;
    let t = n.call(e),
      i = Y(t, "traits");
    return typeof i == "function" ? i.call(t) : i;
  }
  function qa() {
    let e = [];
    try {
      let r = Y(window, "Shopify"),
        s = Y(r, "checkout");
      e.push(...gn(s, _i));
    } catch (r) {}
    let n = new WeakSet();
    for (let r of ["klaviyo", "_learnq", "_klOnsite"])
      try {
        let s = Y(window, r);
        s && typeof s == "object" && !n.has(s) && (n.add(s), e.push(...Ba(s)));
      } catch (s) {}
    let t = new WeakSet();
    try {
      let r = Y(window, "analytics"),
        s = Y(r, "user");
      r &&
        typeof r == "object" &&
        typeof s == "function" &&
        (e.push(...gn(cr(r, s), _i)), t.add(r));
    } catch (r) {}
    let i = Object.getOwnPropertyNames(window),
      o = Math.max(0, i.length - Kn);
    for (let r = o; r < i.length; r += 1)
      try {
        let s = Y(window, i[r]);
        if (
          !s ||
          typeof s != "object" ||
          Array.isArray(s) ||
          t.has(s) ||
          typeof Y(s, "identify") != "function" ||
          typeof Y(s, "track") != "function"
        )
          continue;
        t.add(s);
        let d = Y(s, "getUserTraits"),
          a;
        if (typeof d == "function") a = d.call(s);
        else {
          let c = Y(s, "user");
          if (typeof c != "function") continue;
          a = cr(s, c);
        }
        e.push(...gn(a));
      } catch (s) {}
    return bt(e);
  }
  function Va() {
    if (typeof window == "undefined") return [];
    let e = [],
      n = window.dataLayer;
    Array.isArray(n) && e.push(n);
    let t = Y(window, "adobeDataLayer");
    if (
      (Array.isArray(t) && !e.includes(t) && e.length < rr && e.push(t),
      typeof document == "undefined" || typeof document.getElementsByTagName != "function")
    )
      return e;
    let i = document.getElementsByTagName("script");
    for (let o = 0; o < i.length && o < ya && e.length < rr; o += 1) {
      let r = i[o],
        s = r == null ? void 0 : r.getAttribute("src");
      if (!s) continue;
      let d;
      try {
        d = new URL(s, window.location.href);
      } catch (l) {
        continue;
      }
      if (
        d.protocol !== "https:" ||
        d.hostname !== "www.googletagmanager.com" ||
        d.pathname !== "/gtm.js"
      )
        continue;
      let a = d.searchParams.get("l");
      if (!a || a === "dataLayer" || !Jo.test(a)) continue;
      let c = Y(window, a);
      Array.isArray(c) && !e.includes(c) && e.push(c);
    }
    return e;
  }
  function qn(e, n = !1, t) {
    var r, s, d, a;
    let i = ((r = e.tagName) == null ? void 0 : r.toLowerCase()) === "form" || !!e.form;
    if (!i && (s = e.closest) != null && s.call(e, 'footer, [role="contentinfo"]')) return !0;
    let o = e;
    for (let c = 0; o && c < mr; c += 1) {
      if (c > 0 && o === t) return !1;
      if (
        ((((d = o.tagName) == null ? void 0 : d.toLowerCase()) === "footer" ||
          ((a = o.getAttribute("role")) == null ? void 0 : a.trim().toLowerCase()) ===
            "contentinfo") &&
          !i) ||
        [
          B(o.id),
          B(o.getAttribute("class")),
          B(o.getAttribute("name")),
          B(o.getAttribute("aria-label")),
        ].some((u) => Ae.test(u) || Dn.test(u) || _e.test(u) || (c === 0 && n && Rn.test(u)))
      )
        return !0;
      o = o.parentElement;
    }
    return !1;
  }
  function za(e) {
    var r, s, d, a, c, l, u, h;
    let n = (s = (r = e.tagName) == null ? void 0 : r.toLowerCase()) != null ? s : "",
      t =
        /^h[1-6]$/.test(n) ||
        ((d = e.getAttribute("role")) == null ? void 0 : d.trim().toLowerCase()) === "heading",
      i = e;
    if (t) {
      let p = e.textContent;
      if (typeof p != "string" || p.length > mn || !mt.test(B(p))) return;
      i =
        (l =
          (c =
            (a = e.closest) == null
              ? void 0
              : a.call(e, 'section, article, main, [role="region"]')) != null
            ? c
            : e.parentElement) != null
          ? l
          : e;
    }
    let o = i.getAttribute("aria-labelledby");
    if (!t && o) {
      let p =
          [i.id, i.getAttribute("class"), i.getAttribute("aria-label")].some((f) =>
            mt.test(B(f)),
          ) ||
          i.getAttribute("data-account") !== null ||
          i.getAttribute("data-profile") !== null,
        v =
          (h = (u = Pi(i)) == null ? void 0 : u.filter((f) => f.length <= mn).map(B)) != null
            ? h
            : [];
      if (v.some((f) => Ae.test(f) || Dn.test(f)) || (!p && !v.some((f) => mt.test(f)))) return;
    }
    return typeof i.querySelectorAll == "function" && !qn(i) ? i : void 0;
  }
  function Ka(e, n) {
    var c, l, u, h;
    let t = n.get(e);
    if (t) return t;
    let i = e.getAttribute("data-bind"),
      o =
        (l =
          (c = i == null ? void 0 : i.match(/(?:^|,)\s*(?:text|value)\s*:\s*([^,]+)/)) == null
            ? void 0
            : c[1]) == null
          ? void 0
          : l.trim(),
      r =
        (u =
          o == null
            ? void 0
            : o
                .replace(/\(\)\s*$/, "")
                .split(".")
                .pop()) == null
          ? void 0
          : u.trim(),
      s = r && !/[\s()[\]{}?:,+*/|&=!<>]/.test(r) ? r : void 0,
      d = Sr(e),
      a = {
        hints: [
          e.id,
          e.getAttribute("name"),
          e.getAttribute("class"),
          e.getAttribute("aria-label"),
          e.getAttribute("itemprop"),
          ...((h = Pi(e)) != null ? h : []),
          s,
        ].map(B),
        hasSensitiveAutocomplete: d.some((p) => mi.has(p)),
      };
    return (n.set(e, a), a);
  }
  function ur(e, n, t, i, o, r, s = !1, d, a = Se) {
    let c = a.filter((m) => t[m] < Ne && !i[m].has(n));
    if (c.length === 0) return;
    let l = Ka(n, o);
    if (l.hasSensitiveAutocomplete || qn(n, !0, r)) return;
    let u = d === void 0 ? l.hints : [...l.hints, B(d)];
    if (u.some((m) => Ae.test(m) || Dn.test(m) || _e.test(m) || Rn.test(m))) return;
    let h = !kr(u) && !u.some(Ir),
      p = c.filter((m) => (!x(m) || h) && u.some((E) => Gn(E, m)));
    if (p.length === 0) return;
    let v = n.textContent,
      f = s || br(u);
    for (let m of p) (i[m].add(n), (t[m] += 1), Nr(e, wt(v, m, f), "html", m));
  }
  function ja(e, n, t, i, o, r, s) {
    var u;
    let d = (h, p) => {
      r.has(h) || (ur(n, h, t, i, o, p, !1, void 0, Ye), r.add(h));
    };
    typeof e.matches == "function" && e.matches(gi) && d(e);
    let a = e.querySelectorAll(gi);
    for (let h = 0; h < a.length && Ye.some((p) => t[p] < Ne); h += 1) d(a[h], e);
    if (s === 0 || !Ye.some((h) => t[h] < Ne)) return s;
    let c = e.querySelectorAll(nr),
      l = 0;
    for (let h = 0; h < c.length && s > 0 && l < Sa && Ye.some((p) => t[p] < Ne); h += 1) {
      s -= 1;
      let p = c[h];
      if (qn(p, !0, e)) continue;
      let v = p.textContent;
      if (typeof v != "string" || v.length > mn) continue;
      let f = B(v);
      if (Ae.test(f) || Dn.test(f) || _e.test(f) || Rn.test(f)) continue;
      let m = Ye.filter((S) => t[S] < Ne && Gn(f, S)),
        E = p.parentElement,
        k = (u = p.nextElementSibling) != null ? u : E && E !== e ? E.nextElementSibling : null;
      m.length === 0 || !k || ((l += 1), ur(n, k, t, i, o, e, _n(f), f, m));
    }
    return s;
  }
  function Ga(e) {
    var r, s, d;
    if (typeof document == "undefined" || typeof document.querySelectorAll != "function") return [];
    let n = [],
      t = [],
      i = !1,
      o = Le(() => 0);
    try {
      let a = document.querySelectorAll("input, select, textarea"),
        c = new Map(),
        l = new WeakMap();
      for (let E = 0; E < a.length && Se.some((k) => o[k] < Ne); E += 1) {
        let k = a[E];
        if (!k || typeof k.tagName != "string" || typeof k.type != "string") continue;
        let S = `${k.tagName.toLowerCase()}:${k.type.toLowerCase()}`,
          P = (r = c.get(S)) != null ? r : 0;
        if (P >= gr || (k.form && e.has(k.form))) continue;
        let w = He(k);
        if (!w) continue;
        let _ = (s = w.form) != null ? s : void 0;
        if (_) {
          let N = l.get(_);
          if ((N === void 0 && ((N = qn(_)), l.set(_, N)), N)) continue;
        }
        let y = _ ? Vn(_) : {},
          b = (d = y.intent) != null ? d : "";
        if (wi(_ != null ? _ : w, b) || qn(w, !1, _)) continue;
        c.set(S, P + 1);
        let F = xn(w, !1);
        if (!F) continue;
        let z = $n(F);
        if (_) {
          z.some((N) => yi(F, N)) && e.set(_, y);
          continue;
        }
        let I,
          C = !1,
          A = Un(F),
          L = z.filter((N) => Pa.includes(N));
        for (let N of L) {
          if (o[N] >= Ne || !yi(F, N)) continue;
          C || ((I = w.value), (C = !0));
          let O = Tr(wt(I, N, A), "html", N, w);
          O &&
            (!i && N === "city" && wr(F) ? (n.unshift(O), (i = !0)) : (A ? t : n).push(O),
            (o[N] += 1));
        }
      }
      let u = new Set(),
        h = Le(() => new Set()),
        p = new WeakMap(),
        v = new Set(),
        f = va,
        m = Ea;
      for (let E of [Zo, er]) {
        if (f === 0 || !Ye.some((S) => o[S] < Ne)) break;
        let k = document.querySelectorAll(E);
        for (let S = 0; S < k.length && f > 0 && Ye.some((P) => o[P] < Ne); S += 1) {
          f -= 1;
          let P = za(k[S]);
          !P || u.has(P) || (u.add(P), (m = ja(P, n, o, h, p, v, m)));
        }
      }
    } catch (a) {}
    return (n.some(({ kind: a }) => ee(a)) || n.push(...t), n);
  }
  function $a(e) {
    if (!Fe() || typeof window == "undefined") return [];
    let n = [];
    for (let t of Va()) (t === Te && t === Et) || (n.push(...Ua(t)), t === Te && (Et = t));
    return (n.push(...qa()), n.push(...Ga(e)), n);
  }
  function de(e) {
    return `${e.primary}:${e.secondary}:${e.length}`;
  }
  function Ti(e, n) {
    let t = Q(e, n);
    if (e.ignoredMerchantHashes[n] !== t) {
      if ((e.ignoredFingerprints[n].clear(), (e.ignoredMerchantHashes[n] = t), n === "phone")) {
        (e.merchantPhoneProbeSources.clear(), e.retryableMerchantPhoneProbes.clear());
        for (let o of e.detachedMerchantPhoneProbeTasks.values()) o.pending = void 0;
        e.detachedMerchantPhoneProbeTasks.clear();
      }
      let i = e.merchantPhoneSupplement;
      n === "phone" &&
        i &&
        i.merchantHashSignature !== t &&
        ((i.task.merchantPhoneProbeSignature = void 0), (e.merchantPhoneSupplement = void 0));
    }
    return e.ignoredFingerprints[n];
  }
  function Yn(e) {
    (e.formInputs.size === 0 && e.sources.delete("form"),
      (e.source = D.find((n) => e.sources.has(n))));
  }
  function Ni(e, n, t, i, o) {
    let r = e.merchantPhoneSupplement;
    if (!(n !== "phone" || !r || r.merchantHashSignature !== Q(e, n) || r.fingerprint !== de(t))) {
      if (i === "form") {
        if (!o) return;
        r.formInputs.add(o);
      }
      return (r.sources.add(i), Yn(r), r);
    }
  }
  function Oi(e, n, t, i, o = !1) {
    var d;
    let r = e.find((a) => a.task === n.task);
    if (r) {
      if ((t === "form" && i && ((d = r.inputs) == null || d.add(i)), o)) {
        let a = e.indexOf(r);
        a > 0 && (e.splice(a, 1), e.unshift(r));
      }
      return;
    }
    let s =
      t === "form" ? { task: n.task, inputs: new Set(i ? [i] : n.formInputs) } : { task: n.task };
    o ? e.unshift(s) : e.push(s);
  }
  function se(e, n, t) {
    let i = e.candidatesBySource[n];
    e.candidatesBySource[n] = t;
    let o = new Set(i.filter((s) => !t.includes(s)).map((s) => s.task)),
      r = new Set();
    for (let s of o)
      D.some((a) => e.candidatesBySource[a].some((c) => c.task === s))
        ? Na(e, s)
        : (s.kind === "phone" && s.pending !== void 0 && Xe(e, "phone") !== void 0
            ? e.detachedMerchantPhoneProbeTasks.set(de(s.fingerprint), s)
            : (s.pending = void 0),
          r.add(s.kind));
    r.size > 0 &&
      Promise.resolve().then(() => {
        e.active && Z(e.pixelId) === e && we(e, r);
      });
  }
  function yt(e, n) {
    n.source ||
      ((n.task.merchantPhoneProbeSignature = void 0),
      e.ignoredFingerprints.phone.delete(n.fingerprint),
      e.merchantPhoneProbeSources.delete(n.fingerprint),
      e.retryableMerchantPhoneProbes.delete(n.fingerprint),
      (e.merchantPhoneSupplement = void 0));
  }
  function Wa(e, n) {
    var r, s;
    let t = e.merchantPhoneSupplement;
    if (!t || !t.formInputs.delete(n)) return;
    let i = e.candidatesBySource.form,
      o = i.find((d) => d.task === t.task);
    ((r = o == null ? void 0 : o.inputs) == null || r.delete(n),
      ((s = o == null ? void 0 : o.inputs) == null ? void 0 : s.size) === 0 &&
        se(
          e,
          "form",
          i.filter((d) => d !== o),
        ),
      Yn(t),
      yt(e, t));
  }
  function Ya(e) {
    let n = e.merchantPhoneSupplement;
    !n || n.formInputs.size === 0 || (n.formInputs.clear(), Yn(n));
  }
  function ae(e) {
    var n, t, i, o;
    for (let r of Se) {
      let s = new Set();
      for (let S of D) for (let P of e.candidatesBySource[S]) P.task.kind === r && s.add(P.task);
      let d = yn(e, r),
        a = new Set(d),
        c = Q(e, r),
        l = Ti(e, r),
        u = new Set(d),
        h = e.merchantPhoneSupplement;
      r === "phone" &&
        h &&
        h.merchantHashSignature === Q(e, r) &&
        h.wireValue &&
        u.add(h.wireValue);
      let p = new Set(),
        v = new Set(),
        f = 0,
        m = bi(e.pixelId, r),
        E = Math.max(0, ve(r) - (d.length > 0 ? 1 : 0) - m);
      for (let S of D) {
        let P = e.candidatesBySource[S];
        if (S === "js") {
          let _ = P.findIndex((y) => {
            var b;
            return (
              y.task.kind === r &&
              y.deferredNewest === !0 &&
              (y.task.merchantPhoneProbeSignature !== c ||
                ((b = e.merchantPhoneSupplement) == null ? void 0 : b.merchantHashSignature) === c)
            );
          });
          if (_ >= 0) {
            P = [...P];
            let [y] = P.splice(_, 1);
            ((y.deferredNewest = void 0), P.unshift(y));
          }
        }
        let w = [];
        for (let _ of P) {
          if (_.task.kind !== r) {
            w.push(_);
            continue;
          }
          let y = (n = _.task.wireValues) != null ? n : [],
            b = de(_.task.fingerprint);
          _.task.merchantPhoneProbeSignature !== void 0 &&
            (r !== "phone" ||
              _.task.merchantPhoneProbeSignature !== c ||
              ((t = e.merchantPhoneSupplement) == null ? void 0 : t.merchantHashSignature) === c) &&
            (_.task.merchantPhoneProbeSignature = void 0);
          let F = !1;
          if (y.some((I) => a.has(I))) {
            if (r === "phone" && y.length < 2 && _.task.pending !== void 0 && c) {
              ((_.task.merchantPhoneProbeSignature = c),
                w.push(_),
                p.add(b),
                v.add(_.task),
                (f += 1));
              continue;
            }
            if (
              r === "phone" &&
              (d.length === 1 || d.length === 2) &&
              (y.length === 1 || y.length === 2)
            ) {
              let I = y.filter((O) => !a.has(O)),
                C = d.length === 1 && I.length === 1 ? I[0] : void 0,
                A = d.length === 2 && I.length === 0,
                L = y.length === 1 && _.task.pending === void 0 && I.length === 0,
                N = Q(e, r);
              if ((C || A || L) && N) {
                let O = e.merchantPhoneSupplement;
                if (O && O.merchantHashSignature === N && O.wireValue === C) {
                  if ((O.sources.add(S), S === "form"))
                    for (let j of (i = _.inputs) != null ? i : []) O.formInputs.add(j);
                  Yn(O);
                } else if (
                  !O ||
                  O.merchantHashSignature !== N ||
                  O.source === void 0 ||
                  D.indexOf(S) < D.indexOf(O.source)
                ) {
                  let j = new Set();
                  if (S === "form") for (let ue of (o = _.inputs) != null ? o : []) j.add(ue);
                  e.merchantPhoneSupplement = {
                    fingerprint: b,
                    formInputs: j,
                    merchantHashSignature: N,
                    source: S,
                    sources: new Set([S]),
                    task: _.task,
                    wireValue: C,
                  };
                }
                let M = e.merchantPhoneSupplement;
                (M == null ? void 0 : M.task) === _.task &&
                  (M.wireValue && u.add(M.wireValue), (F = !0));
              }
            }
            (l.add(b), F && (w.push(_), p.add(b), v.add(_.task)));
            continue;
          }
          if (p.has(b) || y.some((I) => u.has(I))) {
            v.has(_.task) && w.push(_);
            continue;
          }
          if (
            r === "phone" &&
            c !== void 0 &&
            _.task.merchantPhoneProbeSignature === c &&
            _.task.pending !== void 0
          ) {
            (w.push(_), p.add(b), v.add(_.task), (f += 1));
            continue;
          }
          if (
            r === "phone" &&
            c !== void 0 &&
            _.task.merchantPhoneProbeSignature === c &&
            E === 0
          ) {
            if (f > 0) {
              (w.push(_), p.add(b), v.add(_.task));
              for (let I of y) u.add(I);
            }
            continue;
          }
          let z =
            r === "phone" &&
            E === 0 &&
            _.task.pending !== void 0 &&
            _.task.merchantPhoneProbeSignature === void 0
              ? Xe(e, r)
              : void 0;
          if (z !== void 0 && hn(e, z, _.task.fingerprint, S, w, !0)) {
            ((_.task.merchantPhoneProbeSignature = z),
              Hn(e, _.task.fingerprint, S),
              w.push(_),
              p.add(b),
              v.add(_.task));
            for (let I of y) u.add(I);
            f += 1;
            continue;
          }
          if (E === 0 && (m > 0 || f > 0)) {
            w.push(_);
            continue;
          }
          if (E !== 0) {
            ((_.task.merchantPhoneProbeSignature = void 0), w.push(_), p.add(b), v.add(_.task));
            for (let I of y) u.add(I);
            (_.task.pending !== void 0 && (f += 1), (E -= 1));
          }
        }
        se(e, S, w);
      }
      let k = new Set();
      for (let S of D) for (let P of e.candidatesBySource[S]) P.task.kind === r && k.add(P.task);
      for (let S of s)
        !k.has(S) &&
          ![...e.detachedMerchantPhoneProbeTasks.values()].includes(S) &&
          (S.pending = void 0);
    }
  }
  function Ri(e, n, t, i, o = !1) {
    let r = D.indexOf(n);
    for (let d = 0; d < D.length; d += 1) {
      let a = D[d];
      if (e.candidatesBySource[a].find((l) => l.task.kind === t && ye(l.task.fingerprint, i)))
        return d >= r;
    }
    let s = Xe(e, t);
    return s && Er(e) >= Ln
      ? !1
      : ki(e, t) > 0 ||
          (s && (Mt(e, s, t, i) !== void 0 || hn(e, s, i, n))) ||
          (o && e.candidatesBySource[n].some((d) => d.task.kind === t))
        ? !0
        : D.slice(r + 1).some((d) => e.candidatesBySource[d].some((a) => a.task.kind === t));
  }
  function fr(e, n) {
    for (let t of D) {
      let i = e.candidatesBySource[t],
        o = i.filter((r) => r.task !== n);
      o.length !== i.length && se(e, t, o);
    }
    e.active && ae(e);
  }
  function Tt(e, n, t) {
    for (let i of D)
      for (let o of e.candidatesBySource[i])
        if (o.task.kind === n && ye(o.task.fingerprint, t)) return o.task;
    if (n === "phone") {
      let i = de(t),
        o = e.detachedMerchantPhoneProbeTasks.get(i);
      if (o) return (e.detachedMerchantPhoneProbeTasks.delete(i), o);
    }
  }
  function we(e, n) {
    let t = new Set();
    for (let [i, o] of e.pendingEvidenceRetries) o.evidence.some((r) => n.has(r.kind)) && t.add(i);
    for (let [i, o] of e.pendingFormRetries)
      Array.from(o.values()).some((r) => Array.from(r.kinds).some((s) => n.has(s))) && t.add(i);
    ae(e);
    for (let i of t) (vi(e, i), Si(e, i));
  }
  function Or(e, n, t, i) {
    let o = Ti(e, n),
      r = de(i);
    if (o.has(r)) return;
    if (x(n)) return { kind: n, fingerprint: i, wireValues: [t] };
    let s = jn(n).field,
      d = { kind: n, fingerprint: i },
      a = e.stateGeneration,
      c;
    if (
      ((c = ut(
        { [s]: t },
        n === "phone"
          ? (u, h) => {
              !h.hash ||
                !e.active ||
                Z(e.pixelId) !== e ||
                e.stateGeneration !== a ||
                d.pending !== c ||
                ((d.wireValues = Array.from(
                  new Set([h.hash, h.phoneNumberWithPlusHash].filter((p) => p !== void 0)),
                )),
                (d.phoneWireValues = {
                  digitsHash: h.hash,
                  leadingPlusHash: h.phoneNumberWithPlusHash,
                }),
                we(e, new Set([n])));
            }
          : void 0,
      ).pending),
      !!c)
    )
      return (
        (d.pending = c),
        n === "phone" &&
          e.merchantPhoneProbeSources.has(r) &&
          e.retryableMerchantPhoneProbes.delete(r),
        c.then(
          (u) => {
            var f, m;
            if (!e.active || Z(e.pixelId) !== e || e.stateGeneration !== a || d.pending !== c)
              return;
            d.pending = void 0;
            let h = u == null ? void 0 : u[s],
              p = n === "phone" ? [h, u == null ? void 0 : u.phone_number_with_plus_sha256] : [h],
              v = Array.from(new Set(p.filter((E) => E !== void 0)));
            if (v.length === 0) {
              let E = n === "phone" && e.detachedMerchantPhoneProbeTasks.get(r) === d;
              if (
                (E && e.detachedMerchantPhoneProbeTasks.delete(r),
                ((m = (f = d.wireValues) == null ? void 0 : f.length) != null ? m : 0) > 0)
              ) {
                (E && e.retryableMerchantPhoneProbes.add(r), we(e, new Set([n])));
                return;
              }
              (o.add(r), fr(e, d), we(e, new Set([n])));
              return;
            }
            if (
              ((d.wireValues = v),
              n === "phone" &&
                h &&
                (d.phoneWireValues = {
                  digitsHash: h,
                  leadingPlusHash: u == null ? void 0 : u.phone_number_with_plus_sha256,
                }),
              n === "phone" && e.detachedMerchantPhoneProbeTasks.get(r) === d)
            ) {
              let E =
                d.merchantPhoneProbeSignature !== void 0 &&
                d.merchantPhoneProbeSignature === Q(e, n);
              ((v.length < 2 || !E) && e.detachedMerchantPhoneProbeTasks.delete(r),
                v.length < 2 && E && e.retryableMerchantPhoneProbes.add(r));
            }
            we(e, new Set([n]));
          },
          () => {
            var u, h, p, v;
            if (e.active && Z(e.pixelId) === e && e.stateGeneration === a && d.pending === c) {
              if (
                ((d.pending = void 0),
                n === "phone" &&
                  ((h = (u = d.wireValues) == null ? void 0 : u.length) != null ? h : 0) < 2 &&
                  e.detachedMerchantPhoneProbeTasks.get(r) === d &&
                  (e.detachedMerchantPhoneProbeTasks.delete(r),
                  e.retryableMerchantPhoneProbes.add(r)),
                ((v = (p = d.wireValues) == null ? void 0 : p.length) != null ? v : 0) > 0)
              ) {
                we(e, new Set([n]));
                return;
              }
              (o.add(r), fr(e, d), we(e, new Set([n])));
            }
          },
        ),
        d
      );
  }
  function Rr(e, n, t = []) {
    var r;
    let i = new Set();
    for (let s of t) s.task.kind === n && s.task.pending !== void 0 && i.add(s.task.pending);
    for (let s of D)
      for (let d of e.candidatesBySource[s])
        d.task.kind === n && d.task.pending !== void 0 && i.add(d.task.pending);
    if (n === "phone")
      for (let s of e.detachedMerchantPhoneProbeTasks.values())
        s.pending !== void 0 && i.add(s.pending);
    let o = q(e.pixelId);
    if (Pt(n) && o != null && o.userHashingPendingCounts[n]) {
      let s = (r = o.userHashingPendingPromises) == null ? void 0 : r[n];
      s && i.add(s);
    }
    return i;
  }
  function Qa(e, n, t) {
    let i = Rr(e, n.kind);
    for (let o of i) {
      let r = e.pendingEvidenceRetries.get(o);
      if (r) {
        if (r.evidence.some((s) => s.source === n.source && s.kind === n.kind && s.raw === n.raw))
          return;
        t
          ? (r.evidence.unshift(n),
            (r.evidence.length = Math.min(r.evidence.length, ve(n.kind))),
            (r.preferNewest = !0))
          : r.evidence.length < ve(n.kind) && r.evidence.push(n);
        return;
      }
      (e.pendingEvidenceRetries.set(o, { evidence: [n], preferNewest: t }),
        o.then(
          () => vi(e, o),
          () => vi(e, o),
        ));
      return;
    }
  }
  function vi(e, n) {
    let t = e.pendingEvidenceRetries.get(n);
    (e.pendingEvidenceRetries.delete(n),
      t && e.active && Z(e.pixelId) === e && Qe() && (ae(e), kt(e, t.evidence, t.preferNewest)));
  }
  function Ei(e, n, t, i, o = []) {
    var s, d, a, c, l, u;
    let r = Rr(e, t, o);
    for (let h of r) {
      let p = e.pendingFormRetries.get(h);
      if (p) {
        let v = (d = (s = He(n)) == null ? void 0 : s.form) != null ? d : n,
          f =
            (c = p.get(n)) != null
              ? c
              : (a = Array.from(p.entries()).find(([m]) => {
                    var E, k;
                    return ((k = (E = He(m)) == null ? void 0 : E.form) != null ? k : m) === v;
                  })) == null
                ? void 0
                : a[1];
        if (f)
          (f.kinds.add(t),
            i &&
              (!f.options || i.passive !== !0) &&
              (f.options = Object.assign({}, f.options, i, {
                inferredNameExclusion:
                  ((l = f.options) == null ? void 0 : l.inferredNameExclusion) === !0 ||
                  i.inferredNameExclusion === !0,
                passive: ((u = f.options) == null ? void 0 : u.passive) === !0 && i.passive === !0,
              })));
        else {
          let m = 0;
          for (let E of p.values()) E.kinds.has(t) && (m += 1);
          if (m >= ve(t) && e.latestMatchingFormOwners[t] === v) {
            for (let [E, k] of p)
              if (k.kinds.has(t)) {
                (k.kinds.delete(t), k.kinds.size === 0 && p.delete(E), (m -= 1));
                break;
              }
          }
          m < ve(t) && p.set(n, { kinds: new Set([t]), options: i ? ge({}, i) : void 0 });
        }
        return;
      }
      (e.pendingFormRetries.set(
        h,
        new Map([[n, { kinds: new Set([t]), options: i ? ge({}, i) : void 0 }]]),
      ),
        h.then(
          () => Si(e, h),
          () => Si(e, h),
        ));
      return;
    }
  }
  function Si(e, n) {
    var i, o, r, s;
    let t = e.pendingFormRetries.get(n);
    if ((e.pendingFormRetries.delete(n), !(!t || !e.active || Z(e.pixelId) !== e || !Qe()))) {
      ae(e);
      for (let [d, a] of t) {
        let c = He(d),
          l = (i = c == null ? void 0 : c.form) != null ? i : d,
          u = new Set(
            Array.from(a.kinds).filter((f) => {
              var E;
              if (((E = a.options) == null ? void 0 : E.passive) === !0) return !0;
              let m = e.latestMatchingFormOwners[f];
              return m === void 0 || m === l;
            }),
          );
        if (u.size === 0) continue;
        let h = e.activeMatchingForm,
          p = e.latestMatchingFormOwner,
          v = ((o = a.options) == null ? void 0 : o.passive) !== !0 && p !== void 0 && p !== l;
        try {
          c != null && c.form
            ? xe(e, c.form, (r = a.options) != null ? r : {}, u)
            : c
              ? Br(e, c, u)
              : xe(e, d, (s = a.options) != null ? s : { passive: !0 }, u);
        } finally {
          v && ((e.activeMatchingForm = h), (e.latestMatchingFormOwner = p));
        }
      }
    }
  }
  function Dr(e, n) {
    let t = Z(e);
    !(t != null && t.active) || Z(e) !== t || n === "externalId" || we(t, new Set([n]));
  }
  function Fr(e) {
    let n = Z(e);
    !(n != null && n.active) || Z(e) !== n || we(n, new Set(ba));
  }
  function kt(e, n, t = !1) {
    let i = new Map();
    for (let o of n)
      x(o.kind) && o.geographyBundle && !i.has(o.source) && i.set(o.source, o.geographyBundle);
    for (let [o, r] of i) {
      let s = e.candidatesBySource[o];
      s.some((d) => x(d.task.kind) && d.geographyBundle !== r) &&
        se(
          e,
          o,
          s.filter((d) => !x(d.task.kind)),
        );
    }
    for (let o of n) {
      if (x(o.kind) && (!o.geographyBundle || i.get(o.source) !== o.geographyBundle)) continue;
      let r = e.candidatesBySource[o.source],
        s = pn(o.raw),
        d = Ti(e, o.kind),
        a = Ni(e, o.kind, s, o.source);
      if (
        (a && Oi(r, a, o.source, void 0, t),
        d.has(de(s)) || r.find((p) => p.task.kind === o.kind && ye(p.task.fingerprint, s)))
      )
        continue;
      let l = Tt(e, o.kind, s);
      if (l) {
        let p = { task: l };
        (o.kind === "phone" &&
          l.merchantPhoneProbeSignature === Q(e, o.kind) &&
          Ii(e, l.fingerprint, o.source),
          x(o.kind) && o.geographyBundle && (p.geographyBundle = o.geographyBundle),
          t && o.source === "js" && l.merchantPhoneProbeSignature === void 0
            ? r.unshift(p)
            : (t && o.source === "js" && (p.deferredNewest = !0), r.push(p)),
          ae(e));
        continue;
      }
      if (!Ri(e, o.source, o.kind, s, t && x(o.kind))) {
        Qa(e, o, t);
        continue;
      }
      let u = ki(e, o.kind) === 0 ? Xe(e, o.kind) : void 0,
        h = Or(e, o.kind, o.raw, s);
      if (h) {
        let p = u !== void 0 && (Mt(e, u, o.kind, s) !== void 0 || hn(e, u, s, o.source, r)),
          v = { task: h };
        (p &&
          ((h.merchantPhoneProbeSignature = u),
          Hn(e, s, o.source),
          t && o.source === "js" && (v.deferredNewest = !0)),
          x(o.kind) && o.geographyBundle && (v.geographyBundle = o.geographyBundle),
          t && o.source === "js" && !p ? r.unshift(v) : r.push(v),
          ae(e));
      }
    }
  }
  function Ci() {
    try {
      Te && Te.push === St && (_t ? Object.defineProperty(Te, "push", _t) : delete Te.push);
    } catch (e) {}
    ((Te = void 0), (Et = void 0), (St = void 0), (_t = void 0));
  }
  function lr(e) {
    try {
      return window.dataLayer === e;
    } catch (n) {
      return !1;
    }
  }
  function Xa() {
    if (!Fe() || typeof window == "undefined") return;
    let e = window.dataLayer;
    if (!Array.isArray(e)) {
      Ci();
      return;
    }
    let n = e;
    if (Te === n && n.push === St) return;
    Ci();
    let t = n.push;
    if (typeof t != "function") return;
    let i = Object.getOwnPropertyDescriptor(n, "push"),
      o = function (...r) {
        if (!Fe() || this !== n || !lr(n)) return t.apply(this, r);
        let s = t.apply(this, r);
        if (!Fe() || !lr(n)) return s;
        try {
          if (!Qe()) return s;
          let d = [],
            a = Math.max(0, r.length - Kn);
          for (let c = a; c < r.length; c += 1) d.push(...gn(r[c]));
          if (d.length === 0) return s;
          for (let c of le.values()) c.active && kt(c, d, !0);
        } catch (d) {}
        return s;
      };
    try {
      if (((n.push = o), n.push !== o)) return;
      ((Te = n), (St = o), (_t = i));
    } catch (r) {}
  }
  function Ja(e, n = Se) {
    (se(
      e,
      "form",
      e.candidatesBySource.form.filter((t) => !n.includes(t.task.kind)),
    ),
      e.candidatesBySource.form.length === 0 && (e.activeMatchingForm = void 0));
  }
  function Lr(e, n) {
    let t = e.candidatesBySource.form.filter((i) => {
      var s;
      let o = i.task.kind;
      if (!ee(o) || (n !== void 0 && i.nameOwner !== n)) return !0;
      let r = new Set();
      for (let d of (s = i.inputs) != null ? s : []) {
        let a = He(d),
          c = a ? xn(a, !1) : void 0;
        c && $n(c).includes(o) && Ar(c, o) && r.add(d);
      }
      return ((i.inputs = r), r.size > 0);
    });
    (se(e, "form", t), e.candidatesBySource.form.length === 0 && (e.activeMatchingForm = void 0));
  }
  function Di(e, n, t, i) {
    var o;
    return Object.assign(
      { task: e, inputs: new Set([t]) },
      ee(n) ? { nameOwner: (o = t.form) != null ? o : void 0 } : {},
      x(n) && i ? { geographyBundle: i } : {},
    );
  }
  function Hr(e, n, t, i, o, r, s) {
    var a;
    let d = (a = Tt(e, n, o)) != null ? a : Or(e, n, t, o);
    if (d) return (s && (d.merchantPhoneProbeSignature = s), Di(d, n, i, r));
  }
  function xr(e, n, t, i = Se, o = !0, r, s = t) {
    var P, w;
    let d =
        i.some(x) || n.some(({ kind: _ }) => x(_)) ? Array.from(new Set([...i, ...Ct])) : [...i],
      a = e.merchantPhoneSupplement,
      c = o && d.includes("phone") && a ? new Set(a.formInputs) : void 0;
    o && d.includes("phone") && Ya(e);
    let l = new Set(n.map(({ kind: _ }) => _));
    if (n.some(({ kind: _ }) => x(_))) for (let _ of Ct) l.add(_);
    let u = o
        ? e.candidatesBySource.form.flatMap((_) => {
            if (!d.includes(_.task.kind)) return [_];
            if (l.has(_.task.kind) || !_.inputs) return [];
            let y = new Set([..._.inputs].filter((b) => !hi(b, t)));
            return y.size === 0
              ? []
              : y.size === _.inputs.size
                ? [_]
                : [Object.assign({}, _, { inputs: y })];
          })
        : [...e.candidatesBySource.form],
      h = u.length,
      p = !1,
      v = !1,
      f = Le(
        (_) =>
          u.filter((y) => {
            var b;
            return (
              y.task.kind === _ &&
              y.task.merchantPhoneProbeSignature === void 0 &&
              y.task !== ((b = e.merchantPhoneSupplement) == null ? void 0 : b.task)
            );
          }).length,
      ),
      m = Le((_) => Math.max(0, ve(_) - (yn(e, _).length > 0 ? 1 : 0) - bi(e.pixelId, _))),
      E = Xe(e, "phone"),
      k = E !== void 0 && u.some((_) => _.task.merchantPhoneProbeSignature === E);
    for (let _ = 0; _ < n.length; _ += 1) {
      let y = n[_],
        b = pn(y.normalized),
        F = n.slice(_ + 1).filter((M) => M.kind === y.kind && !ye(pn(M.normalized), b)).length,
        z = Ni(e, y.kind, b, "form", y.input);
      if (z) {
        (Oi(u, z, "form", y.input), (p = !0));
        continue;
      }
      let I = u.find((M) => M.task.kind === y.kind && ye(M.task.fingerprint, b));
      if (I) {
        ((P = I.inputs) == null || P.add(y.input), (p = !0));
        continue;
      }
      let C = Tt(e, y.kind, b);
      if (C) {
        (u.push(Di(C, y.kind, y.input, t)), (p = !0));
        let M = C.merchantPhoneProbeSignature;
        M !== void 0 && M === Q(e, y.kind)
          ? (Ii(e, C.fingerprint, "form"), (k = !0))
          : y.kind === "phone" &&
              C.pending !== void 0 &&
              E !== void 0 &&
              (f[y.kind] >= m[y.kind] || F === m[y.kind] - f[y.kind]) &&
              !k &&
              hn(e, E, C.fingerprint, "form", u, !0)
            ? ((C.merchantPhoneProbeSignature = E), Hn(e, C.fingerprint, "form"), (k = !0))
            : C !== ((w = e.merchantPhoneSupplement) == null ? void 0 : w.task) && (f[y.kind] += 1);
        continue;
      }
      let A = y.kind === "phone" ? Q(e, y.kind) : void 0,
        L = A === void 0 ? void 0 : Mt(e, A, y.kind, b),
        N =
          y.kind === "phone" &&
          (L !== void 0 ||
            (f[y.kind] >= m[y.kind] && E !== void 0 && !k && hn(e, E, b, "form", u)));
      if (f[y.kind] >= m[y.kind] && !N) {
        (Ei(e, s, y.kind, r, u), (v = !0));
        continue;
      }
      if (!N && !Ri(e, "form", y.kind, b, !0)) {
        (Ei(e, s, y.kind, r, u), (v = !0));
        continue;
      }
      let O = Hr(e, y.kind, y.normalized, y.input, b, t, N ? A : void 0);
      O && (u.push(O), (p = !0), N ? ((k = !0), Hn(e, b, "form")) : (f[y.kind] += 1));
    }
    if (!(p || u.length > h)) {
      if (o && e.activeMatchingForm !== t) {
        let _ = !1,
          y = e.candidatesBySource.form.filter((b) => {
            if (!d.includes(b.task.kind) || !b.inputs) return !0;
            for (let F of [...b.inputs]) hi(F, t) && (b.inputs.delete(F), (_ = !0));
            return b.inputs.size > 0;
          });
        if (
          (y.length !== e.candidatesBySource.form.length && (_ = !0),
          _ && se(e, "form", y),
          a && c != null && c.size && e.merchantPhoneSupplement === a)
        ) {
          for (let b of c) hi(b, t) || a.formInputs.add(b);
          (a.formInputs.size > 0 ? a.sources.add("form") : a.sources.delete("form"),
            Yn(a),
            yt(e, a));
        }
        return (_ && ae(e), v);
      }
      return o
        ? (se(e, "form", u),
          a && e.merchantPhoneSupplement === a && yt(e, a),
          (e.activeMatchingForm = u.length > 0 ? t : void 0),
          ae(e),
          !0)
        : v;
    }
    return (
      se(e, "form", u),
      a && e.merchantPhoneSupplement === a && yt(e, a),
      (o || !e.activeMatchingForm) && (e.activeMatchingForm = t),
      ae(e),
      !0
    );
  }
  function He(e) {
    if (!e || typeof e != "object") return;
    let n = e;
    if (
      typeof n.tagName != "string" ||
      !zn.has(n.tagName.toLowerCase()) ||
      typeof n.getAttribute != "function"
    )
      return;
    let t = n;
    return typeof t.type == "string" ? t : void 0;
  }
  function hi(e, n) {
    if (e === n) return !0;
    let t = He(e);
    if (!t) return !1;
    if (t.form) return t.form === n;
    if ("contains" in n && typeof n.contains == "function")
      try {
        return n.contains(t);
      } catch (i) {
        return !1;
      }
    return !1;
  }
  function Ur(e, n = $n(e)) {
    let t = Un(e),
      i = [];
    for (let o of n) {
      let r = wt(e.value, o, t),
        s = r === void 0 ? void 0 : jn(o).normalize(r);
      if (s) {
        if ((i.push({ kind: o, normalized: s }), !t || !ee(o))) break;
      } else if (o === "email" && Wn(e)) break;
    }
    return i;
  }
  function Br(e, n, t) {
    var P, w, _, y, b, F, z;
    let i = He(n);
    if (!i) return;
    let o = (P = i.form) != null ? P : void 0,
      r = o != null ? o : i,
      s = o ? Vn(o) : void 0,
      d = t === void 0 || t.has("firstName") || t.has("lastName");
    if ((o && s && d && Mr(e, o, s) && Lr(e), wi(r))) {
      o && s && xe(e, o, s, t);
      return;
    }
    let a = xn(i, !1);
    if (!a) return;
    let c = $n(a).filter((I) => t === void 0 || t.has(I)),
      l = c.some(x),
      u = e.candidatesBySource.form.some((I) => {
        var C;
        return ee(I.task.kind) && ((C = I.inputs) == null ? void 0 : C.has(i));
      }),
      h = e.activeMatchingForm,
      p =
        h !== void 0 &&
        h !== i &&
        "contains" in h &&
        typeof h.contains == "function" &&
        h.contains(i),
      v = o != null ? o : p ? h : void 0;
    if (v && (u || c.some((I) => ee(I)) || l)) {
      xe(e, v, s != null ? s : Vn(v), t);
      return;
    }
    let f = [];
    if (c.length > 0)
      try {
        ((a.value = i.value), (f = Ur(a, c)));
      } catch (I) {
        f = [];
      }
    let m = f.some(({ kind: I, normalized: C }) => {
      var A;
      return (
        I === "phone" &&
        ((A = e.merchantPhoneSupplement) == null ? void 0 : A.fingerprint) === de(pn(C))
      );
    });
    if (
      ((t === void 0 || t.has("phone")) && !m && Wa(e, i),
      Bn(a) &&
        ((f = f.filter(({ kind: I, normalized: C }) => {
          var O;
          if (
            !e.candidatesBySource.form.find((M) => {
              var j;
              return (
                M.task.kind === I &&
                Array.from((j = M.inputs) != null ? j : []).some((ue) => {
                  let Re = xn(ue, !1);
                  return Re !== void 0 && !Bn(Re);
                })
              );
            })
          )
            return !0;
          let L = pn(C),
            N = e.candidatesBySource.form.find(
              (M) => M.task.kind === I && ye(M.task.fingerprint, L),
            );
          return ((O = N == null ? void 0 : N.inputs) == null || O.add(i), !1);
        })),
        f.length === 0))
    )
      return;
    let E = new Set(f.map(({ kind: I }) => I));
    for (let I of [...e.candidatesBySource.form])
      (t === void 0 || t.has(I.task.kind)) &&
        (w = I.inputs) != null &&
        w.has(i) &&
        !E.has(I.task.kind) &&
        (I.inputs.delete(i),
        I.inputs.size === 0 &&
          se(
            e,
            "form",
            e.candidatesBySource.form.filter((C) => C !== I),
          ));
    if (f.length === 0) {
      e.candidatesBySource.form.length === 0 && (e.activeMatchingForm = void 0);
      return;
    }
    let k = e.latestMatchingFormOwner,
      S = new Map(Array.from(E).map((I) => [I, e.latestMatchingFormOwners[I]]));
    e.latestMatchingFormOwner = r;
    for (let { kind: I } of f) e.latestMatchingFormOwners[I] = r;
    if (e.activeMatchingForm !== r || f.some(({ kind: I }) => x(I))) {
      if (
        !xr(
          e,
          f.map(({ kind: C, normalized: A }) => ({ input: i, kind: C, normalized: A })),
          r,
          Array.from(E),
          !0,
          o ? (s != null ? s : {}) : void 0,
          i,
        )
      ) {
        e.latestMatchingFormOwner = k;
        for (let C of E) e.latestMatchingFormOwners[C] = S.get(C);
      }
      return;
    }
    for (let { kind: I, normalized: C } of f) {
      let A = e.candidatesBySource.form.find((M) => {
          var j;
          return M.task.kind === I && ((j = M.inputs) == null ? void 0 : j.has(i));
        }),
        L = pn(C),
        N = Ni(e, I, L, "form", i);
      if (N) {
        (A &&
          !ye(A.task.fingerprint, L) &&
          ((_ = A.inputs) == null || _.delete(i),
          ((y = A.inputs) != null && y.size) ||
            se(
              e,
              "form",
              e.candidatesBySource.form.filter((M) => M !== A),
            )),
          Oi(e.candidatesBySource.form, N, "form", i));
        continue;
      }
      if (A && ye(A.task.fingerprint, L)) continue;
      A &&
        ((b = A.inputs) == null || b.delete(i),
        ((F = A.inputs) != null && F.size) ||
          se(
            e,
            "form",
            e.candidatesBySource.form.filter((M) => M !== A),
          ));
      let O = e.candidatesBySource.form.find((M) => M.task.kind === I && ye(M.task.fingerprint, L));
      if (O) (z = O.inputs) == null || z.add(i);
      else {
        let M = e.candidatesBySource.form.filter((an) => {
            var ho;
            return (
              an.task.kind === I &&
              an.task.merchantPhoneProbeSignature === void 0 &&
              an.task !== ((ho = e.merchantPhoneSupplement) == null ? void 0 : ho.task)
            );
          }).length,
          j = Tt(e, I, L);
        if (j) {
          let an = I === "phone" ? Q(e, I) : void 0;
          (an !== void 0 && j.merchantPhoneProbeSignature === an && Ii(e, j.fingerprint, "form"),
            e.candidatesBySource.form.push(Di(j, I, i)),
            ae(e));
          continue;
        }
        let ue = ki(e, I) === 0 ? Xe(e, I) : void 0,
          Re = ue !== void 0 && (Mt(e, ue, I, L) !== void 0 || hn(e, ue, L, "form"));
        if (!(Re || (M < ve(I) && Ri(e, "form", I, L)))) {
          Ei(e, i, I, o ? (s != null ? s : {}) : void 0);
          continue;
        }
        let mo = Hr(e, I, C, i, L, void 0, Re ? ue : void 0);
        mo && (Re && Hn(e, L, "form"), e.candidatesBySource.form.push(mo), ae(e));
      }
    }
    e.candidatesBySource.form.length === 0 && (e.activeMatchingForm = void 0);
  }
  function Fi(e) {
    var n, t;
    if (Qe())
      for (let i of le.values())
        i.active &&
          Br(i, (t = (n = e.composedPath) == null ? void 0 : n.call(e)[0]) != null ? t : e.target);
  }
  function qr(e) {
    e.key === "Enter" && Fi(e);
  }
  function xe(e, n, t = {}, i) {
    var z, I;
    if (!e.active || !n || typeof n != "object") return;
    let o = n,
      { intent: r = "", passive: s = !1 } = t,
      a = (i === void 0 || i.has("firstName") || i.has("lastName")) && Mr(e, o, t);
    if ((a && !s ? Ja(e, ["firstName", "lastName"]) : a && Lr(e, o), wi(o, r))) return;
    let c, l;
    if ("elements" in n) ((c = n), (l = c.elements));
    else if ("querySelectorAll" in n && typeof n.querySelectorAll == "function")
      l = n.querySelectorAll("input, select, textarea");
    else return;
    if (!l || typeof l.length != "number") return;
    let u = [],
      h = [],
      p = new Set(),
      v = new Set(),
      f = new Set(),
      m = new Map();
    for (let C = 0; C < l.length; C += 1) {
      let A = l[C];
      if (!A || typeof A.tagName != "string" || typeof A.type != "string") continue;
      let L = `${A.tagName.toLowerCase()}:${A.type.toLowerCase()}`,
        N = (z = m.get(L)) != null ? z : 0;
      if (N >= gr) continue;
      let O = He(A);
      if (!O || (!c && O.form)) continue;
      m.set(L, N + 1);
      for (let R of e.candidatesBySource.form)
        (i === void 0 || i.has(R.task.kind)) &&
          (I = R.inputs) != null &&
          I.has(O) &&
          ((R.task.kind === "email" || R.task.kind === "phone") && p.add(R.task.kind),
          ee(R.task.kind) && v.add(R.task.kind));
      let M = xn(O, !1);
      if (!M) continue;
      let j = $n(M).filter((R) => i === void 0 || i.has(R));
      for (let R of j)
        ((R === "phone" || (R === "email" && Wn(M))) && p.add(R),
          ee(R) && v.add(R),
          x(R) && f.add(R));
      let ue = j.filter((R) => !ee(R) || !a || Ar(M, R));
      if (!ue.some((R) => (s ? yi(M, R) : Ai[R](M)))) continue;
      try {
        M.value = O.value;
      } catch (R) {
        continue;
      }
      let Re = Ur(M, ue);
      for (let R of Re)
        h.push({
          snapshot: M,
          kind: R.kind,
          normalized: R.normalized,
          confidence: R.kind === "email" ? xa(M) : R.kind === "city" && wr(M) ? 3 : 2,
          confirmation: Bn(M),
          geographyBundle: x(R.kind) ? o : void 0,
        });
    }
    let E = Aa(h);
    E.sort((C, A) => A.confidence - C.confidence);
    let k = E.some(({ kind: C, snapshot: A }) => ee(C) && !Un(A)),
      S = E.filter((C) => !(k && ee(C.kind) && Un(C.snapshot))),
      P = new Set();
    for (let C of ["firstName", "lastName"])
      new Set(S.filter((L) => L.kind === C).map((L) => L.normalized)).size > 1 && P.add(C);
    let w = Le(() => new Set());
    for (let C of S) {
      if (P.has(C.kind)) continue;
      let A = w[C.kind],
        L = C.kind === "phone" ? e.merchantPhoneSupplement : void 0,
        N = L !== void 0 && L.merchantHashSignature === Q(e, C.kind),
        O = ve(C.kind) + (Xe(e, C.kind) || N ? Ln : 0);
      A.size >= O ||
        (C.confirmation && A.size > 0 && !A.has(C.normalized)) ||
        (u.push({ input: C.snapshot.input, kind: C.kind, normalized: C.normalized }),
        C.confirmation || A.add(C.normalized));
    }
    let _ = Array.from(
        new Set([...u.map(({ kind: C }) => C), ...p, ...v, ...P, ...(f.size > 0 ? Ct : [])]),
      ),
      y = e.latestMatchingFormOwner,
      b = new Map(_.map((C) => [C, e.latestMatchingFormOwners[C]]));
    if (!s && _.length > 0) {
      e.latestMatchingFormOwner = o;
      for (let C of _) e.latestMatchingFormOwners[C] = o;
    }
    let F = xr(e, u, o, _, !s || e.activeMatchingForm === o, t);
    if (!s && !F) {
      e.latestMatchingFormOwner = y;
      for (let C of _) e.latestMatchingFormOwners[C] = b.get(C);
    }
  }
  function pr(e, n) {
    let t = e.activeMatchingForm;
    if (t) {
      let i = n.get(t);
      i !== void 0 && xe(e, t, Object.assign({}, i, { passive: !0 }));
    }
    for (let [i, o] of n) i !== t && xe(e, i, Object.assign({}, o, { passive: !0 }));
  }
  function Za(e, n) {
    var t, i;
    try {
      let o = e.submitter,
        r = zr(o);
      return r &&
        ((i = r.form) != null ? i : (t = r.closest) == null ? void 0 : t.call(r, "form")) === n
        ? r
        : void 0;
    } catch (o) {
      return;
    }
  }
  function Vr(e) {
    var o, r;
    if (!Qe()) return;
    let n = (r = (o = e.composedPath) == null ? void 0 : o.call(e)[0]) != null ? r : e.target;
    if (!n || typeof n != "object") return;
    let t = Za(e, n),
      i = Vn(n);
    if (t)
      try {
        i.intent = Li(t);
      } catch (s) {}
    for (let s of le.values()) s.active && xe(s, n, i);
  }
  function zr(e) {
    var t;
    let n = e;
    for (let i = 0; n && typeof n == "object" && i < ha; i += 1) {
      let o = n,
        r = typeof o.tagName == "string" ? o.tagName.toLowerCase() : "";
      if (
        r === "button" ||
        r === "input" ||
        (typeof o.getAttribute == "function" &&
          ((t = o.getAttribute("role")) == null ? void 0 : t.trim().toLowerCase()) === "button")
      )
        return o;
      n = o.parentElement;
    }
  }
  function Li(e) {
    return [
      B(e.textContent),
      B(e.value),
      B(e.name),
      B(e.id),
      B(typeof e.getAttribute == "function" ? e.getAttribute("aria-label") : void 0),
    ].join(" ");
  }
  function Vn(e) {
    var r;
    let n = e,
      t = [];
    try {
      if (typeof n.querySelectorAll == "function") {
        let s = n.querySelectorAll(ar);
        for (let d = 0; d < s.length && d < _a; d += 1) t.push(s[d]);
      }
    } catch (s) {}
    if (t.length === 0)
      try {
        let s = (r = n.querySelector) == null ? void 0 : r.call(n, ar);
        s && t.push(s);
      } catch (s) {}
    let i = "",
      o = !1;
    for (let s of t)
      if (!(!s || typeof s != "object"))
        try {
          let d = Li(s);
          (i || (i = d), o || (o = gt.test(d)));
        } catch (d) {}
    return { intent: i, inferredNameExclusion: o };
  }
  function ed(e) {
    let n = e.parentElement;
    for (let t = 0; n && t < mr; t += 1) {
      let i = n.tagName.toLowerCase();
      if (i === "body" || i === "html") return;
      if (typeof n.querySelector == "function" && n.querySelector("input, select, textarea"))
        return n;
      n = n.parentElement;
    }
  }
  function Kr(e) {
    var a, c, l, u, h, p, v, f, m;
    if (!Fe()) return;
    let n = zr((c = (a = e.composedPath) == null ? void 0 : a.call(e)[0]) != null ? c : e.target);
    if (
      !n ||
      n.disabled ||
      ((u = (l = n.getAttribute) == null ? void 0 : l.call(n, "aria-disabled")) == null
        ? void 0
        : u.trim().toLowerCase()) === "true" ||
      (typeof n.matches == "function" && n.matches(":disabled"))
    )
      return;
    let t = n.tagName.toLowerCase(),
      o =
        (typeof n.type == "string" ? n.type.toLowerCase() : "") ||
        (t === "button"
          ? "submit"
          : ((p = (h = n.getAttribute) == null ? void 0 : h.call(n, "role")) == null
                ? void 0
                : p.trim().toLowerCase()) === "button"
            ? "button"
            : "");
    if (o !== "submit" && o !== "image" && o !== "button") return;
    let r =
      (m = (f = n.form) != null ? f : (v = n.closest) == null ? void 0 : v.call(n, "form")) != null
        ? m
        : ed(n);
    if (!r) return;
    let s = Li(n);
    if (!Qe()) return;
    let d = Object.assign(Vn(r), { intent: s });
    for (let E of le.values()) E.active && xe(E, r, d);
  }
  function nd(e) {
    e.stateGeneration += 1;
    for (let n of D) for (let t of e.candidatesBySource[n]) t.task.pending = void 0;
    for (let n of e.detachedMerchantPhoneProbeTasks.values()) n.pending = void 0;
    (e.detachedMerchantPhoneProbeTasks.clear(), (e.candidatesBySource = _r()));
    for (let n of Se) e.ignoredFingerprints[n].clear();
    ((e.ignoredMerchantHashes = {}),
      (e.activeMatchingForm = void 0),
      (e.latestMatchingFormOwner = void 0),
      (e.latestMatchingFormOwners = {}),
      (e.excludedNameOwners = new WeakSet()),
      e.pendingEvidenceRetries.clear(),
      e.pendingFormRetries.clear(),
      (e.merchantPhoneSupplement = void 0),
      e.merchantPhoneProbeSources.clear(),
      e.retryableMerchantPhoneProbes.clear());
  }
  function vt() {
    (Ci(),
      De &&
        (De.removeEventListener("change", Fi, !0),
        De.removeEventListener("keydown", qr, !0),
        De.removeEventListener("click", Kr, !0),
        De.removeEventListener("submit", Vr, !0),
        (De = void 0)));
  }
  function Je(e, n) {
    let t = e ? wa(n) : Z(n);
    if (!t) {
      !e && !Fe() && vt();
      return;
    }
    if (!e) {
      ((t.active = !1), nd(t), Fe() || vt());
      return;
    }
    (t.active || (Et = void 0),
      (t.active = !0),
      typeof document != "undefined" &&
        (De !== document &&
          (vt(),
          document.addEventListener("change", Fi, !0),
          document.addEventListener("keydown", qr, !0),
          document.addEventListener("click", Kr, !0),
          document.addEventListener("submit", Vr, !0),
          (De = document)),
        Qn(t.pixelId)));
  }
  function jr(e, n = !0, t) {
    var l, u, h, p, v, f;
    let i = Z(t),
      o = ft(e);
    n && i != null && i.active && ae(i);
    let r = {},
      s = {},
      d = Le(() => new Set()),
      a = Le(() => 0);
    (o != null && o.external_id_sha256 && (s.eid = o.external_id_sha256),
      o != null && o.country && (s.co = o.country),
      o != null && o.city && (s.ct = o.city),
      o != null && o.region && (s.rg = o.region));
    let c = (l = o == null ? void 0 : o.postal_code) != null ? l : o == null ? void 0 : o.zip_code;
    c && (s.pc = c);
    for (let m of ct) {
      if (!Pt(m.kind)) continue;
      let E = o == null ? void 0 : o[m.field],
        k = m.kind === "phone" ? (o == null ? void 0 : o.phone_number_with_plus_sha256) : void 0,
        S = m.kind === "phone" ? [E, k] : [E],
        P = Array.from(new Set(S.filter((w) => w !== void 0))).slice(0, m.kind === "phone" ? 2 : 1);
      if (P.length > 0) {
        for (let w of P) d[m.kind].add(w);
        ((a[m.kind] = 1),
          m.kind === "phone" ? ((s.ph = E), k && k !== E && (s.php = k)) : (s[m.wire] = P[0]));
      }
    }
    if ((Object.keys(s).length > 0 && (r.in = s), n && i != null && i.active))
      for (let m of D) {
        let E = m === "form" ? "fm" : m === "html" ? "ht" : "js",
          k =
            (u = i.candidatesBySource[m].find((S) => x(S.task.kind) && S.geographyBundle)) == null
              ? void 0
              : u.geographyBundle;
        for (let S of Se) {
          let P = [],
            w = [],
            _ = [],
            y =
              S === "phone" &&
              ((h = i.merchantPhoneSupplement) == null ? void 0 : h.source) === m &&
              i.merchantPhoneSupplement.merchantHashSignature === Q(i, S)
                ? i.merchantPhoneSupplement.wireValue
                : void 0;
          if (y && !d[S].has(y)) {
            (d[S].add(y), P.push(y));
            let b = (p = i.merchantPhoneSupplement) == null ? void 0 : p.task;
            ir(y, b == null ? void 0 : b.phoneWireValues, w, _);
          }
          for (let b of i.candidatesBySource[m]) {
            if (a[S] >= ve(S)) break;
            let F = (v = b.task.wireValues) != null ? v : [];
            if (
              b.task.kind === S &&
              b.task.merchantPhoneProbeSignature === void 0 &&
              (!x(S) || (k !== void 0 && b.geographyBundle === k)) &&
              F.length > 0 &&
              !F.some((z) => d[S].has(z))
            ) {
              for (let z of F) (d[S].add(z), P.push(z));
              (S === "phone" && or(F, b.task.phoneWireValues, w, _), (a[S] += 1));
            }
          }
          if (P.length > 0) {
            let b = (f = r[E]) != null ? f : {};
            (S === "firstName"
              ? (b.fn = P[0])
              : S === "lastName"
                ? (b.ln = P[0])
                : S === "country"
                  ? (b.co = P[0])
                  : S === "city"
                    ? (b.ct = P[0])
                    : S === "region"
                      ? (b.rg = P[0])
                      : S === "postalCode"
                        ? (b.pc = P[0])
                        : S === "phone"
                          ? (w.length > 0 && (b.ph = w), _.length > 0 && (b.php = _))
                          : (b.em = P),
              (r[E] = b));
          }
        }
      }
    return Object.keys(r).length > 0 ? r : void 0;
  }
  function Gr(e) {
    let n = Z(e);
    return !!(
      n != null &&
      n.active &&
      D.some((t) =>
        n.candidatesBySource[t].some((i) => {
          var s;
          if (i.task.pending === void 0) return !1;
          if (i.task.kind !== "phone") return !0;
          let o = yn(n, "phone"),
            r = (s = i.task.wireValues) != null ? s : [];
          return o.length !== 2 || r.length === 0 || r.some((d) => !o.includes(d));
        }),
      )
    );
  }
  function Qn(e) {
    if (Qe())
      try {
        Xa();
        let n = new Map(),
          t = $a(n);
        if (e !== void 0) {
          let i = Z(e);
          i != null && i.active && (pr(i, n), kt(i, t));
          return;
        }
        for (let i of le.values()) i.active && (pr(i, n), kt(i, t));
      } catch (n) {}
  }
  function $r() {
    (vt(), le.clear());
  }
  var td = "oaiq_cs:",
    Xn = "v",
    Ot = "c",
    vn = "g",
    Wr = new WeakMap();
  function Nt(e) {
    return e === Xn || e === vn;
  }
  function Hi(e) {
    return e === Ot || e === vn;
  }
  function xi(e, n) {
    let t = Nt(e) || Nt(n),
      i = Hi(e) || Hi(n);
    return t && i ? vn : i ? Ot : t ? Xn : void 0;
  }
  function Ui() {
    if (!G()) return null;
    let e = Wr.get(window);
    return (e || ((e = new Map()), Wr.set(window, e)), e);
  }
  function Yr() {
    var e;
    if (!G()) return null;
    try {
      return (e = window.sessionStorage) != null ? e : null;
    } catch (n) {
      return (U("consent_session_storage_unavailable", n), null);
    }
  }
  function Qr(e) {
    let n = Yr();
    if (n)
      try {
        let t = n.getItem(e);
        if (t === Xn || t === Ot || t === vn) return t;
        if (t !== null) return (U("consent_session_storage_invalid_value"), vn);
      } catch (t) {
        U("consent_session_storage_read_failed", t);
      }
  }
  function id(e) {
    var t;
    let n = (t = Ui()) == null ? void 0 : t.get(e);
    return n != null ? n : Qr(e);
  }
  function Bi(e, n) {
    var t;
    (t = Ui()) == null || t.set(e, n);
  }
  function od(e, n) {
    let t = Yr();
    if (t)
      try {
        t.setItem(e, n);
      } catch (i) {
        U("consent_session_storage_write_failed", i);
      }
  }
  function qi(e) {
    try {
      return `${td}${encodeURIComponent(e)}`;
    } catch (n) {
      return (U("consent_session_storage_key_failed", n), null);
    }
  }
  function Xr(e, n, t) {
    let i = qi(e);
    if (!i) return null;
    let o = id(i),
      r = t && !Nt(o),
      s = Nt(o) || r,
      d = n && s && !Hi(o);
    if (!r && !d) return null;
    let a = xi(o, r && d ? vn : d ? Ot : Xn);
    return (a && Bi(i, a), { isFirstVisit: r, isFirstConsentGrant: d });
  }
  function rd(e) {
    let n = qi(e);
    n && Bi(n, Xn);
  }
  function Vi(e) {
    let n = e.consentSessionMarker;
    if (!(n != null && n.revocableGrant)) return !1;
    let t = Object.assign({}, e.metadata, {
      consent: !1,
      dropped_event_count: 0,
      dropped_event_reason_counts: {},
      dropped_event_name_counts: {},
      dropped_event_phase_counts: {},
    });
    return (
      delete t.is_first_consent_grant_in_session,
      (e.metadata = t),
      (n.state = "v"),
      (n.revocableGrant = !1),
      rd(n.pixelId),
      !0
    );
  }
  function zi(e, n) {
    var r;
    let t = qi(e);
    if (!t) return;
    let i = xi(Qr(t), n);
    if (!i) return;
    od(t, i);
    let o = xi((r = Ui()) == null ? void 0 : r.get(t), i);
    o && Bi(t, o);
  }
  var ne = null,
    En = !1,
    Jn = !1;
  function Rt(e) {
    return typeof e == "string" && e.length > 0 && e.length <= 128 && !/[^A-Za-z0-9_-]/.test(e);
  }
  function Zr(e) {
    let n = window.sessionStorage.getItem(Yt);
    if (!n) return null;
    try {
      let t = JSON.parse(n);
      if (!t || typeof t != "object" || Array.isArray(t)) return null;
      let i = t;
      return !Rt(i.pixelId) ||
        !Rt(i.testSessionId) ||
        typeof i.expiresAtMs != "number" ||
        !Number.isFinite(i.expiresAtMs) ||
        i.expiresAtMs <= 0 ||
        i.expiresAtMs > e + 18e5
        ? null
        : { pixelId: i.pixelId, testSessionId: i.testSessionId, expiresAtMs: i.expiresAtMs };
    } catch (t) {
      return null;
    }
  }
  function es() {
    if (((ne = null), (En = !1), (Jn = !1), typeof window == "undefined")) return;
    let e = Date.now();
    try {
      ne = Zr(e);
    } catch (n) {
      Jn = !0;
    }
    try {
      let n = new URLSearchParams(window.location.search),
        t = n.getAll(bo),
        i = n.getAll(Io);
      if (t.length === 0 && i.length === 0) return;
      if (t.length !== 1 || i.length !== 1 || !Rt(t[0]) || !Rt(i[0])) {
        En = !0;
        return;
      }
      let o = t[0],
        r = i[0];
      if ((ne == null ? void 0 : ne.testSessionId) === o) {
        En = ne.pixelId !== r;
        return;
      }
      ne = { pixelId: r, testSessionId: o, expiresAtMs: e + 18e5 };
      try {
        window.sessionStorage.setItem(Yt, JSON.stringify(ne));
      } catch (s) {
        Jn = !0;
      }
    } catch (n) {
      En = !0;
    }
  }
  function ns() {
    if (!(En || Jn || typeof window == "undefined"))
      try {
        ne = Zr(Date.now());
      } catch (e) {
        Jn = !0;
      }
  }
  function Zn(e = Date.now()) {
    return En || !ne || e >= ne.expiresAtMs
      ? null
      : { pixelId: ne.pixelId, testSessionId: ne.testSessionId };
  }
  function ts(e, n, t) {
    var i, o, r;
    try {
      let s =
        (o = (i = window.webkit) == null ? void 0 : i.messageHandlers) == null
          ? void 0
          : o.openaiConversionEvent;
      return typeof (s == null ? void 0 : s.postMessage) != "function"
        ? (r = cd(e, n, t)) != null
          ? r
          : zo(e, n, t)
        : new Promise((d) => {
            let a = setTimeout(() => d(!1), 2e3),
              c = (l) => {
                (clearTimeout(a), d(l));
              };
            try {
              Promise.resolve(
                s.postMessage(JSON.stringify({ version: 1, pixelId: e, sdkVersion: ke, body: n })),
              )
                .then((l) => {
                  let u = l;
                  c((u == null ? void 0 : u.version) === 1 && u.accepted_events === t);
                })
                .catch(() => c(!1));
            } catch (l) {
              c(!1);
            }
          });
    } catch (s) {
      return;
    }
  }
  var ad = 4,
    Ki = 0,
    dd = 0;
  function cd(e, n, t) {
    let i = window.openaiConversionEvent;
    if (
      !i ||
      typeof i != "object" ||
      typeof i.postMessage != "function" ||
      typeof i.addEventListener != "function" ||
      typeof i.removeEventListener != "function"
    )
      return;
    if (Ki >= ad) return Promise.resolve(!1);
    let o = `${J()}_${++dd}`;
    return (
      Ki++,
      new Promise((r) => {
        let s = !1,
          d = setTimeout(() => a(!1), 2e3),
          a = (l) => {
            if (!s) {
              ((s = !0), clearTimeout(d), Ki--);
              try {
                i.removeEventListener("message", c);
              } catch (u) {}
              r(l);
            }
          },
          c = (l) => {
            try {
              if (typeof l.data != "string" || l.data.length > 4096) return;
              let u = JSON.parse(l.data);
              if ((u == null ? void 0 : u.requestId) !== o) return;
              a(u.version === 1 && u.accepted_events === t);
            } catch (u) {}
          };
        try {
          (i.addEventListener("message", c),
            i.postMessage(
              JSON.stringify({ version: 1, requestId: o, pixelId: e, sdkVersion: ke, body: n }),
            ));
        } catch (l) {
          a(!1);
        }
      })
    );
  }
  var ji = !1,
    Ze,
    Dt = [];
  function ud() {
    var e, n;
    try {
      let t = window,
        i =
          (n = (e = t.webkit) == null ? void 0 : e.messageHandlers) == null
            ? void 0
            : n.openaiAdClickContextV1;
      if (typeof (i == null ? void 0 : i.postMessage) == "function")
        return { kind: "webkit", handler: i };
      let o = t.openaiAdClickContextV1;
      return typeof (o == null ? void 0 : o.postMessage) == "function" &&
        typeof o.addEventListener == "function" &&
        typeof o.removeEventListener == "function"
        ? { kind: "android", handler: o }
        : void 0;
    } catch (t) {
      return;
    }
  }
  function Ue() {
    Ze == null || Ze();
  }
  function Sn() {
    return Ze !== void 0;
  }
  function et() {
    ((ji = !1), Ue());
  }
  function Gi(e) {
    if (!T() || H() === !1 || fn()) return (Ue(), !1);
    if (Ze) return (Dt.push(e), !0);
    if (ji) return !1;
    ji = !0;
    let n = ud();
    if (!n) return !1;
    Dt.push(e);
    let t = !1,
      i,
      o = () => {
        if (t) return;
        ((t = !0), clearTimeout(s));
        try {
          i == null || i();
        } catch (a) {}
        Ze = void 0;
        let d = Dt;
        Dt = [];
        for (let a of d) a();
      },
      r = (d) => {
        if (!t)
          try {
            if (!d || typeof d != "object" || Array.isArray(d)) return;
            let a = d.oppref;
            if (a !== null && !oe(a)) return;
            (oe(a) && T() && H() !== !1 && !fn() && ((g.nativeClickId = a), ie(fe, a, 30 * 86400)),
              o());
          } catch (a) {}
      },
      s = setTimeout(o, 250);
    Ze = o;
    try {
      if (n.kind === "webkit") Promise.resolve(n.handler.postMessage("get")).then(r, o);
      else {
        let d = n.handler,
          a = J(),
          c = (l) => {
            try {
              if (typeof l.data != "string") return;
              let u = JSON.parse(l.data);
              (u == null ? void 0 : u.requestId) === a && r(u);
            } catch (u) {}
          };
        ((i = () => d.removeEventListener("message", c)),
          d.addEventListener("message", c),
          d.postMessage(JSON.stringify({ requestId: a })));
      }
    } catch (d) {
      o();
    }
    return !0;
  }
  var ld = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
    pd = 365 * 24 * 60 * 60;
  function Cn(e) {
    return typeof e == "string" && ld.test(e);
  }
  function gd(e) {
    ((e[6] = (e[6] & 15) | 64), (e[8] = (e[8] & 63) | 128));
    let n = Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
    return `${n.slice(0, 8)}-${n.slice(8, 12)}-${n.slice(12, 16)}-${n.slice(16, 20)}-${n.slice(20)}`;
  }
  function md() {
    let e = typeof window != "undefined" ? window.crypto : globalThis.crypto;
    if (typeof (e == null ? void 0 : e.randomUUID) == "function") {
      let n = e.randomUUID();
      if (Cn(n)) return n;
    }
    if (typeof (e == null ? void 0 : e.getRandomValues) == "function")
      return gd(e.getRandomValues(new Uint8Array(16)));
    U("browser_ref_random_unavailable");
  }
  function $i() {
    if (!T()) return;
    let e = he(dn);
    if (Cn(e)) return e;
    e !== void 0 && Nn(dn);
    let n = md();
    if (!n || !ie(dn, n, pd)) return;
    let t = he(dn);
    return t === n && Cn(t) ? t : void 0;
  }
  function Ft() {
    Nn(dn);
  }
  var hd = new Set(["page_viewed", "items_added", "checkout_started", "order_created"]);
  function Wi(e) {
    var r;
    if (
      !T() ||
      !G() ||
      window.top !== window ||
      ((r = window.location) == null ? void 0 : r.protocol) !== "https:"
    )
      return;
    let n = e.pixelId + ":",
      t = new URLSearchParams(window.location.search).get(So);
    if (Cn(t)) return (ie(at, n + t, 30 * 86400, "host"), t);
    if (e.shoppingRef !== void 0) return e.shoppingRef;
    if (g.shoppingCookieRevoked) return;
    let i = he(at);
    if (!(i != null && i.startsWith(n))) return;
    let o = i.slice(n.length);
    return Cn(o) ? o : void 0;
  }
  function Yi(e, n) {
    return hd.has(n) ? e.shoppingRef : void 0;
  }
  function Lt() {
    ((g.shoppingCookieRevoked = !0), Nn(at));
  }
  var Xi = {
      appointment_scheduled: "customer_action",
      checkout_started: "contents",
      contents_viewed: "contents",
      custom: "custom",
      items_added: "contents",
      lead_created: "customer_action",
      order_created: "contents",
      page_viewed: "contents",
      registration_completed: "customer_action",
      subscription_created: "plan_enrollment",
      trial_started: "plan_enrollment",
    },
    _d = { contents: !0, custom: !0, customer_action: !0, plan_enrollment: !0 },
    rs = {
      contents: ["type", "amount", "currency", "contents"],
      custom: ["type", "plan_id", "amount", "currency", "contents"],
      customer_action: ["type", "amount", "currency"],
      plan_enrollment: ["type", "plan_id", "amount", "currency", "contents"],
    },
    ss = ["id", "name", "content_type", "quantity", "amount", "currency"],
    yd = ["event_id", "eventId", "custom_event_name", "opt_out"],
    vd = /^[A-Za-z]{3}$/,
    is = /^[0-9a-f]{64}$/i,
    Ed = /^[a-z0-9](?:[a-z0-9_-]{0,62}[a-z0-9])?$/,
    Sd =
      "eventOptions.custom_event_name must be 1-64 characters of letters, numbers, underscores, or dashes, and must start and end with a letter or number.",
    Cd = "eventOptions.custom_event_name must not overlap with reserved event names.",
    bd = ["pixelId", "oppref", "debug", "user"],
    Id = [
      ...An.map(({ field: e }) => e),
      "phone_number_with_plus_sha256",
      "country",
      "city",
      "region",
      "postal_code",
      "zip_code",
    ];
  function Be(e) {
    return !!e && typeof e == "object" && !Array.isArray(e);
  }
  function W(e, n) {
    return e[n] !== void 0;
  }
  function bn(e) {
    return typeof e == "string" && e.length > 0;
  }
  function nt(e) {
    return typeof e == "string" && Object.prototype.hasOwnProperty.call(Xi, e);
  }
  function kd(e) {
    return typeof e == "string" && Object.prototype.hasOwnProperty.call(_d, e);
  }
  function Ce(e, n, t, i = !1) {
    return n === void 0
      ? !1
      : typeof n != "string" || (!i && n.length === 0)
        ? (e.push(`${t} should be ${i ? "a string" : "a non-empty string"}.`), !0)
        : !1;
  }
  function Qi(e, n, t) {
    return n !== void 0 && !Number.isInteger(n) ? (e.push(`${t} should be an integer.`), !0) : !1;
  }
  function as(e, n, t) {
    if (n !== void 0) {
      if (!bn(n)) {
        e.push(`${t} should be a non-empty string.`);
        return;
      }
      vd.test(n) || e.push(`${t} should be a 3-letter ISO 4217 currency code.`);
    }
  }
  function Pd(e, n) {
    if (!bn(n)) return;
    let t = n.toLowerCase();
    if (!Ed.test(t))
      return (e.push(Sd), { code: "invalid_custom_event_name", field: "custom_event_name" });
    if (nt(t))
      return (e.push(Cd), { code: "invalid_custom_event_name", field: "custom_event_name" });
  }
  function tt(e, n, t, i) {
    let o = Object.keys(n);
    for (let r = 0; r < o.length; r += 1) {
      let s = o[r];
      t.includes(s) || e.push(`${i}.${s} is not a documented field.`);
    }
  }
  function Md(e, n, t, i) {
    if (W(n, "amount") && !W(n, "currency"))
      return (
        e.push(`${t}.currency is required when ${i} is present.`),
        { code: "missing_currency", field: "data.currency" }
      );
    if (W(n, "currency") && (as(e, n.currency, `${t}.currency`), typeof n.currency != "string"))
      return { code: "invalid_field_type", field: "data.currency" };
  }
  function Ad(e, n, t, i) {
    let o = `eventProps.contents[${n}]`;
    if (!Be(e)) {
      i.push(`${o} should be an object.`);
      return;
    }
    (tt(i, e, ss, o), Ce(i, e.id, `${o}.id`), Ce(i, e.name, `${o}.name`, !0));
    let r = Ce(i, e.content_type, `${o}.content_type`),
      s = Qi(i, e.quantity, `${o}.quantity`),
      d = Qi(i, e.amount, `${o}.amount`),
      a;
    return (
      r && typeof e.content_type != "string"
        ? (a = { code: "invalid_field_type", field: "data.contents[].content_type" })
        : s
          ? (a = { code: "invalid_field_type", field: "data.contents[].quantity" })
          : d && (a = { code: "invalid_amount", field: "data.contents[].amount" }),
      W(e, "amount") && !t && !W(e, "currency")
        ? (i.push(
            `${o}.currency is required when ${o}.amount is present and eventProps.currency is absent.`,
          ),
          a != null ? a : { code: "missing_currency", field: "data.contents[].currency" })
        : (W(e, "currency") &&
            (as(i, e.currency, `${o}.currency`),
            !a &&
              typeof e.currency != "string" &&
              (a = { code: "invalid_field_type", field: "data.contents[].currency" })),
          a)
    );
  }
  function wd(e, n) {
    if (!W(e, "contents")) return;
    if (!Array.isArray(e.contents))
      return (
        n.push("eventProps.contents should be an array."),
        { code: "invalid_field_type", field: "data.contents" }
      );
    let t = bn(e.currency),
      i;
    for (let o = 0; o < e.contents.length; o += 1) {
      let r = Ad(e.contents[o], o, t, n);
      i || (i = r);
    }
    return i;
  }
  function Td(e, n, t) {
    if (n == null) {
      e && t.push(`eventProps.type should be "${e}".`);
      return;
    }
    if (!Be(n))
      return (
        t.push("eventProps should be an object when provided."),
        { code: "invalid_field_type", field: "data" }
      );
    e && tt(t, n, rs[e], "eventProps");
    let i,
      o = n.type;
    e
      ? o === void 0
        ? (t.push(`eventProps.type should be "${e}".`),
          (i = { code: "missing_required_field", field: "data.type" }))
        : o !== e &&
          (t.push(`eventProps.type should be "${e}".`),
          typeof o != "string" && (i = { code: "invalid_field_type", field: "data.type" }))
      : o !== void 0 &&
        !kd(o) &&
        t.push("eventProps.type should be a documented data object type.");
    let r = Qi(t, n.amount, "eventProps.amount"),
      s = Md(t, n, "eventProps", "eventProps.amount");
    if (
      (i || (r ? (i = { code: "invalid_amount", field: "data.amount" }) : (i = s)),
      (e === "custom" || e === "plan_enrollment") && Ce(t, n.plan_id, "eventProps.plan_id"),
      e === "contents" || e === "custom" || e === "plan_enrollment")
    ) {
      let d = wd(n, t);
      i || (i = d);
    }
    return i;
  }
  function Nd(e, n, t) {
    if (n == null)
      return e === "custom"
        ? (t.push("eventOptions.custom_event_name is required for custom events."),
          { code: "custom_event_name_required", field: "custom_event_name" })
        : void 0;
    if (!Be(n)) {
      t.push("eventOptions should be an object when provided.");
      return;
    }
    let i;
    if (
      (tt(t, n, yd, "eventOptions"),
      W(n, "event_id") && Ce(t, n.event_id, "eventOptions.event_id"),
      W(n, "eventId") && Ce(t, n.eventId, "eventOptions.eventId"),
      W(n, "custom_event_name"))
    ) {
      Ce(t, n.custom_event_name, "eventOptions.custom_event_name");
      let o = Pd(t, n.custom_event_name);
      e === "custom" &&
        (bn(n.custom_event_name)
          ? (i = o)
          : (i = {
              code:
                n.custom_event_name == null || n.custom_event_name === ""
                  ? "custom_event_name_required"
                  : "invalid_field_type",
              field: "custom_event_name",
            }));
    }
    return (
      W(n, "opt_out") &&
        typeof n.opt_out != "boolean" &&
        (t.push("eventOptions.opt_out should be a boolean."),
        i || (i = { code: "invalid_field_type", field: "opt_out" })),
      e !== "custom" &&
        W(n, "custom_event_name") &&
        t.push("eventOptions.custom_event_name is only supported for custom events."),
      e === "custom" &&
        !bn(n.custom_event_name) &&
        (t.push("eventOptions.custom_event_name is required for custom events."),
        i || (i = { code: "custom_event_name_required", field: "custom_event_name" })),
      i
    );
  }
  function ds(e, n) {
    let t = [];
    if (!Be(e)) return (t.push("init config should be an object."), t);
    if (
      (tt(t, e, bd, "init"),
      W(e, "oppref") &&
        !oe(e.oppref) &&
        t.push("init.oppref should be a non-empty, well-formed string."),
      W(e, "pixelId")
        ? Ce(t, e.pixelId, "init.pixelId")
        : n || t.push("init.pixelId is required on the first init call."),
      W(e, "debug") && typeof e.debug != "boolean" && t.push("init.debug should be a boolean."),
      W(e, "user"))
    )
      if (!Be(e.user)) t.push("init.user should be an object.");
      else {
        tt(t, e.user, Id, "init.user");
        for (let { field: i } of An)
          if (W(e.user, i)) {
            let o = e.user[i];
            Ce(t, typeof o == "string" ? o.trim() : o, `init.user.${i}`);
          }
        if (W(e.user, "phone_number_with_plus_sha256")) {
          let i = e.user.phone_number_with_plus_sha256,
            o = typeof i == "string" ? i.trim() : i;
          if (typeof o != "string" || o.length === 0)
            Ce(t, o, "init.user.phone_number_with_plus_sha256");
          else if (!is.test(o))
            t.push(
              "init.user.phone_number_with_plus_sha256 should be a 64-character hexadecimal SHA-256 digest.",
            );
          else {
            let r = e.user.phone_number_sha256;
            (typeof r != "string" || !is.test(r.trim())) &&
              t.push(
                "init.user.phone_number_with_plus_sha256 requires init.user.phone_number_sha256 to be a 64-character hexadecimal SHA-256 digest.",
              );
          }
        }
      }
    return t;
  }
  function Ht(e) {
    return nt(e) ? e : "unknown";
  }
  function cs(e, n, t) {
    let i = [];
    if (!bn(e))
      return (
        i.push("eventName should be a non-empty string."),
        { issues: i, diagnosticReason: "unsupported_event_name" }
      );
    let o = nt(e) ? Xi[e] : void 0;
    o || i.push("eventName is not a documented measurement event.");
    let r = [],
      s = Td(o, n, r),
      d = [],
      a = Nd(e, t, d);
    if ((i.push(...r, ...d), !o))
      return {
        issues: i,
        diagnosticReason: "unsupported_event_name",
        diagnosticDetail: { code: "unknown_event_type", field: "type" },
      };
    if (n == null)
      return {
        issues: i,
        diagnosticReason: "missing_event_props",
        diagnosticDetail: { code: "missing_required_field", field: "data" },
      };
    if (r.length > 0) {
      let c = Be(t) ? t.custom_event_name : void 0,
        u =
          (typeof c != "string" || (c !== "" && !nt(c.toLowerCase()))) &&
          (a == null ? void 0 : a.field) === "custom_event_name"
            ? a
            : s,
        h = { issues: i, diagnosticReason: "invalid_event_props" };
      return (u && (h.diagnosticDetail = u), h);
    }
    if (d.length > 0) {
      let c = { issues: i, diagnosticReason: "invalid_event_options" };
      return (a && (c.diagnosticDetail = a), c);
    }
    return { issues: i };
  }
  function os(e, n) {
    let t = Object.create(null);
    for (let i of Object.keys(e)) t[i] = void 0;
    for (let i of n) {
      let o = e[i];
      o !== void 0 && (t[i] = o);
    }
    return t;
  }
  function us(e, n) {
    if (!nt(e) || !Be(n)) return n;
    let t = os(n, rs[Xi[e]]),
      i = t.contents;
    if (Array.isArray(i)) {
      let o = [],
        r = i.length;
      for (let s = 0; s < r; s += 1) {
        let d = i[s];
        o[s] = Be(d) ? os(d, ss) : d;
      }
      t.contents = o;
    }
    return t;
  }
  var Ld = 250,
    ze = "oai::diagnostic",
    Hd = "openai::sdk_init",
    eo = 2147483647,
    xt = 64,
    fs = 60 * 1024,
    Ie = 64 * 1024,
    nn = new WeakMap(),
    ls = new WeakMap();
  function ro(e, n) {
    return Object.prototype.hasOwnProperty.call(e, n);
  }
  function ms(e) {
    e.metadata &&
      ((e.metadata.schema_version = 1),
      delete e.metadata.dropped_event_details,
      delete e.metadata.dropped_event_details_schema_version);
  }
  function X(e) {
    var n, t;
    return (
      e.eventName === ze &&
      (((n = e.metadata) == null ? void 0 : n.is_first_visit_in_session) === !0 ||
        ((t = e.metadata) == null ? void 0 : t.is_first_consent_grant_in_session) === !0)
    );
  }
  function tn(e, n) {
    var o, r;
    let t = n != null ? n : K().find((s) => s.pendingEvents.includes(e));
    if (!t) return !1;
    let i = t.transport;
    return (
      ((r = (o = i.activeFetchRequest) == null ? void 0 : o.events.has(e)) != null ? r : !1) ||
      i.credentiallessEventsInFlight.has(e)
    );
  }
  function $() {
    ((nn = new WeakMap()),
      di(),
      (g.consent = !1),
      Me(!0),
      In(!1),
      (g.browserRef = void 0),
      Ft(),
      (g.clickId = void 0),
      (g.explicitClickId = void 0),
      (g.nativeClickId = void 0),
      Lo(),
      Lt());
    let e = K();
    if (e.length === 0) {
      (me.splice(0, me.length), et());
      return;
    }
    for (let n of e) {
      n.shoppingRef = void 0;
      let t = n.pendingEvents.filter(X).filter((i) => {
        var o, r;
        return (
          (i.clickContext = {}),
          (i.metadata = Object.assign({}, i.metadata, {
            dropped_event_count: 0,
            dropped_event_reason_counts: {},
            dropped_event_name_counts: {},
            dropped_event_phase_counts: {},
          })),
          ms(i),
          !((o = i.consentSessionMarker) != null && o.revocableGrant) || tn(i, n)
            ? !0
            : (Vi(i), ((r = i.metadata) == null ? void 0 : r.is_first_visit_in_session) === !0)
        );
      });
      (n.pendingEvents.splice(0, n.pendingEvents.length, ...t), _s(n));
    }
    et();
  }
  function so(e) {
    return (
      e.transport.activeFetchRequest !== null || e.transport.credentiallessEventsInFlight.size > 0
    );
  }
  function Bt(e) {
    return e.pendingEvents.length > 0 && e.pendingEvents.every(X);
  }
  function Ve(e) {
    ((e.transport.nextFlushRetryAtMs = null), (e.transport.consecutiveFlushFailures = 0));
  }
  function be(e) {
    (e.transport.flushSchedulerInterval &&
      (clearInterval(e.transport.flushSchedulerInterval),
      (e.transport.flushSchedulerInterval = null)),
      (e.transport.firstPendingEventAtMs = null),
      (e.transport.lastPendingEventAtMs = null));
  }
  function hs(e) {
    let n = un();
    ((e.transport.firstPendingEventAtMs = n), (e.transport.lastPendingEventAtMs = n));
  }
  function qt(e) {
    e.transport.consecutiveFlushFailures += 1;
    let n = Math.min(5e3 * vo(2, e.transport.consecutiveFlushFailures - 1), 3e5);
    e.transport.nextFlushRetryAtMs = un() + n;
  }
  function no(e) {
    if (!T()) for (let n of e) Vi(n) && ms(n);
  }
  function it(e, n) {
    let t = e.pendingEvents,
      i = 0;
    for (; i < n.length && t[i] === n[i];) i += 1;
    let o = n.slice(0, i);
    t.splice(0, i);
    for (let r of n.slice(i)) {
      let s = t.indexOf(r);
      s >= 0 && (t.splice(s, 1), o.push(r));
    }
    for (let r of o)
      r.consentSessionMarker && zi(r.consentSessionMarker.pixelId, r.consentSessionMarker.state);
    if ((Ve(e), t.length === 0)) {
      be(e);
      return;
    }
    (hs(e), te(e.pixelId));
  }
  function _s(e) {
    let n = e ? [e] : K();
    for (let t of n) (be(t), Ve(t));
  }
  function ys() {
    ((nn = new WeakMap()), di());
    for (let e of K())
      (_s(e),
        (e.transport.activeFetchRequest = null),
        e.transport.credentiallessEventsInFlight.clear());
  }
  function xd(e) {
    try {
      return new URL(e);
    } catch (n) {
      return (U("invalid_endpoint_url", n, { endpoint: e }), null);
    }
  }
  function Ut(e, n) {
    if (typeof navigator != "undefined" && typeof navigator.sendBeacon == "function")
      try {
        if (navigator.sendBeacon(e, n)) return !0;
      } catch (t) {
        U("send_beacon_failed", t, { endpoint: e });
      }
    return !1;
  }
  function Ud(e = 1, n = g.pixelId) {
    if (!g.endpoint || !n) return null;
    let t = xd(g.endpoint);
    return t
      ? (t.searchParams.set(cn.PixelId, n),
        t.searchParams.set(cn.SdkType, Co),
        t.searchParams.set(cn.SdkVersion, ke),
        t.searchParams.set(cn.Timestamp, String(Date.now())),
        t.searchParams.set(cn.EventCount, String(Math.max(1, Math.floor(e)))),
        t.toString())
      : null;
  }
  function ao(e, n, t) {
    let i = q(n);
    if (!T() || !g.initialized || !i) return;
    let o = Date.now(),
      r = {
        testSessionContext: Zn(o),
        clickContext: { clickId: g.clickId },
        eventName: ze,
        metadata: {
          type: "diagnostic",
          schema_version: 1,
          config: ge({ automatic_advanced_matching: e }, t != null ? t : {}),
          dropped_event_count: 0,
          dropped_event_reason_counts: {},
          dropped_event_name_counts: {},
          dropped_event_phase_counts: {},
        },
        eventId: J(),
        time: o,
      };
    (wn(r, i.pixelId),
      i.pendingEvents.push(r),
      V(g, "SDK config telemetry queued", { config: "automatic_advanced_matching", outcome: e }),
      te(i.pixelId));
  }
  function te(e) {
    let n = e === void 0 ? K() : [q(e)];
    for (let t of n) {
      if (!t) continue;
      if (!T() && !Bt(t)) {
        (t.pendingEvents.splice(0, t.pendingEvents.length), Ve(t), be(t));
        continue;
      }
      if (t.pendingEvents.length === 0) {
        (t.transport.activeFetchRequest || Ve(t), be(t));
        continue;
      }
      if (!g.initialized) {
        be(t);
        continue;
      }
      if (typeof setInterval != "function") {
        Ke(void 0, t.pixelId);
        continue;
      }
      let i = t.transport,
        o = un();
      (i.firstPendingEventAtMs == null && (i.firstPendingEventAtMs = o),
        (i.lastPendingEventAtMs = o),
        i.flushSchedulerInterval ||
          (i.flushSchedulerInterval = setInterval(() => {
            if (t.pendingEvents.length === 0 || !g.initialized) {
              be(t);
              return;
            }
            if (!T() && !Bt(t)) {
              (t.pendingEvents.splice(0, t.pendingEvents.length), Ve(t), be(t));
              return;
            }
            if (i.activeFetchRequest) return;
            let r = un(),
              s = i.nextFlushRetryAtMs != null && r >= i.nextFlushRetryAtMs;
            if (i.nextFlushRetryAtMs != null && !s) return;
            let d = Bd(t) ? 4e3 : 1e3,
              a = i.lastPendingEventAtMs != null && r - i.lastPendingEventAtMs >= d,
              c = i.firstPendingEventAtMs != null && r - i.firstPendingEventAtMs >= 4e3;
            (s || a || c) && Ke(void 0, t.pixelId);
          }, Ld)));
    }
  }
  function ps(e, n = !0) {
    var t, i, o, r, s;
    return {
      test_session_id: (t = e.testSessionId) != null ? t : null,
      type: e.eventName,
      oppcref: T() ? e.shoppingRef : void 0,
      oppref: X(e)
        ? T() &&
          ((i = e.metadata) == null ? void 0 : i.consent) === !0 &&
          oe((o = e.clickContext) == null ? void 0 : o.clickId)
          ? e.clickContext.clickId
          : void 0
        : n
          ? (r = e.clickContext) == null
            ? void 0
            : r.clickId
          : void 0,
      timestamp_ms: e.time,
      id: e.eventId,
      source_url: e.sourceUrl,
      referrer_url: e.referrerUrl,
      opt_out: e.optOut,
      custom_event_name: e.eventName === "custom" ? e.customEventName : void 0,
      data: e.eventName === ze ? Vd(e.metadata) : (s = e.metadata) != null ? s : {},
    };
  }
  function en(e) {
    return e === Hd || e === ze;
  }
  function Bd(e) {
    return e.pendingEvents.length > 0 && e.pendingEvents.every((n) => n.eventName === ze);
  }
  function Ji(e, n, t) {
    var i, o, r;
    try {
      let s = (i = e.metadata) == null ? void 0 : i[t],
        d = (o = n.metadata) == null ? void 0 : o[t];
      for (let a in d) ro(d, a) && (s[a] = ((r = s[a]) != null ? r : 0) + d[a]);
      return s;
    } catch (s) {
      return {};
    }
  }
  function qd(e, n) {
    try {
      let t = e.metadata,
        i = n.metadata;
      if (!t || !i) return null;
      let o = t.dropped_event_details,
        r = i.dropped_event_details;
      if ((o && o.length > xt) || (r && r.length > xt)) return null;
      if (!o) return r;
      if (!r) return o;
      if (o.length === 1 && r.length === 1) {
        let d = o[0],
          a = r[0];
        if (d.reason === a.reason && d.code === a.code && d.field === a.field) {
          let c = d.count + a.count;
          return !Number.isInteger(c) || c <= 0 || c > eo ? null : ((d.count = c), o);
        }
      }
      let s = ls.get(o);
      if (!s || s.size !== o.length) {
        s = new Map();
        for (let d = 0; d < o.length; d += 1) {
          let { reason: a, code: c, field: l } = o[d],
            u = `${a}|${c}|${l}`;
          s.has(u) || s.set(u, d);
        }
        ls.set(o, s);
      }
      for (let d = 0; d < r.length; d += 1) {
        let a = r[d],
          c = `${a.reason}|${a.code}|${a.field}`,
          l = s.get(c),
          u = l === void 0 ? void 0 : o[l];
        if (u) {
          let h = u.count + a.count;
          if (!Number.isInteger(h) || h <= 0 || h > eo) return null;
          u.count = h;
        } else {
          if (o.length >= xt) return null;
          (s.set(c, o.length), o.push(a));
        }
      }
      return o;
    } catch (t) {
      return null;
    }
  }
  function Zi(e, n) {
    let t = {};
    for (let i in e) {
      let o = e[i];
      !ro(e, i) ||
        typeof o != "number" ||
        o <= 0 ||
        ((n === "dropped_event_reason_counts"
          ? /^(?:unsupported_event_name|missing_event_props|invalid_event_props|invalid_event_options)$/.test(
              i,
            )
          : n === "dropped_event_phase_counts"
            ? /^(?:before_init|after_init)$/.test(i)
            : i === "unknown" || Ht(i) === i) &&
          (t[i] = o));
    }
    return t;
  }
  function Vd(e) {
    try {
      if (e && !ro(e, "dropped_event_details_schema_version")) {
        let n = e.dropped_event_details,
          t = e.dropped_event_count;
        if (
          (e.schema_version === 2 && !n) ||
          typeof t != "number" ||
          !Number.isSafeInteger(t) ||
          t < 0
        )
          throw new Error();
        let i = {
          type: "diagnostic",
          schema_version: n ? 2 : 1,
          dropped_event_count: t,
          dropped_event_reason_counts: Zi(
            e.dropped_event_reason_counts,
            "dropped_event_reason_counts",
          ),
          dropped_event_name_counts: Zi(e.dropped_event_name_counts, "dropped_event_name_counts"),
          dropped_event_phase_counts: Zi(
            e.dropped_event_phase_counts,
            "dropped_event_phase_counts",
          ),
        };
        if (n) {
          if (!Array.isArray(n) || n.length === 0 || n.length > xt) throw new Error();
          let s = [];
          for (let d = 0; d < n.length; d += 1) {
            let { reason: a, code: c, field: l, count: u } = n[d];
            if (
              typeof a != "string" ||
              !/^(?:unsupported_event_name|missing_event_props|invalid_event_props|invalid_event_options)$/.test(
                a,
              ) ||
              typeof c != "string" ||
              !/^(?:(?:unknown_event|invalid_field)_type|missing_(?:required_field|currency)|invalid_(?:amount|custom_event_name)|custom_event_name_required)$/.test(
                c,
              ) ||
              typeof l != "string" ||
              !/^(?:type|custom_event_name|action_source|source_url|referrer_url|opt_out|data(?:\.(?:type|amount|currency|contents(?:\[\]\.(?:content_type|quantity|amount|currency))?))?)$/.test(
                l,
              ) ||
              !Number.isInteger(u) ||
              u <= 0 ||
              u > eo
            )
              throw new Error();
            s.push({ reason: a, code: c, field: l, count: u });
          }
          i.dropped_event_details = s;
        }
        let o = e.consent;
        (typeof o == "boolean" && (i.consent = o),
          e.is_first_visit_in_session === !0 && (i.is_first_visit_in_session = !0),
          e.is_first_consent_grant_in_session === !0 && (i.is_first_consent_grant_in_session = !0));
        let r = e.config;
        if (r) {
          let s = r.automatic_advanced_matching;
          if (
            typeof s != "string" ||
            !/^(?:enabled|disabled|not_found|invalid|request_failed)$/.test(s)
          )
            throw new Error();
          let d = { automatic_advanced_matching: s };
          if (r.retry_attempted !== void 0 || r.retry_succeeded !== void 0) {
            if (r.retry_attempted !== !0 || typeof r.retry_succeeded != "boolean")
              throw new Error();
            ((d.retry_attempted = !0), (d.retry_succeeded = r.retry_succeeded));
          }
          i.config = d;
        }
        return i;
      }
    } catch (n) {}
    return {
      type: "diagnostic",
      schema_version: 1,
      dropped_event_count: 0,
      dropped_event_reason_counts: {},
      dropped_event_name_counts: {},
      dropped_event_phase_counts: {},
    };
  }
  function qe(e, n) {
    var t;
    return (t = e.metadata) == null ? void 0 : t[n];
  }
  function to(e, n) {
    var _, y, b;
    let t =
        ((_ = e.metadata) == null ? void 0 : _.dropped_event_count) +
        ((y = n.metadata) == null ? void 0 : y.dropped_event_count),
      i = qd(e, n),
      o = Ji(e, n, "dropped_event_reason_counts"),
      r = Ji(e, n, "dropped_event_name_counts"),
      s = Ji(e, n, "dropped_event_phase_counts"),
      d = qe(n, "consent"),
      a = qe(e, "consent"),
      c = typeof d == "boolean" ? d : a,
      l = qe(n, "config"),
      u = qe(e, "config"),
      h =
        l && typeof l == "object" && !Array.isArray(l)
          ? l
          : u && typeof u == "object" && !Array.isArray(u)
            ? u
            : void 0,
      p = qe(e, "is_first_visit_in_session") === !0 || qe(n, "is_first_visit_in_session") === !0,
      v =
        qe(e, "is_first_consent_grant_in_session") === !0 ||
        qe(n, "is_first_consent_grant_in_session") === !0;
    !X(e) && X(n) && (e.clickContext = (b = n.clickContext) != null ? b : {});
    let f = e.consentSessionMarker,
      m = n.consentSessionMarker,
      E = (f == null ? void 0 : f.state) === "c" || (f == null ? void 0 : f.state) === "g",
      k = (m == null ? void 0 : m.state) === "c" || (m == null ? void 0 : m.state) === "g",
      S = (f == null ? void 0 : f.state) === "v" || (f == null ? void 0 : f.state) === "g",
      P = (m == null ? void 0 : m.state) === "v" || (m == null ? void 0 : m.state) === "g",
      w = E ? f : k ? m : S ? f : P ? m : void 0;
    if (w) {
      let F = E || k;
      e.consentSessionMarker = Object.assign({}, w, {
        state: F && (S || P) ? "g" : F ? "c" : "v",
        revocableGrant:
          F &&
          (!E || (f == null ? void 0 : f.revocableGrant) === !0) &&
          (!k || (m == null ? void 0 : m.revocableGrant) === !0),
      });
    } else delete e.consentSessionMarker;
    return (
      (e.metadata = Object.assign(
        {
          type: "diagnostic",
          schema_version: i ? 2 : 1,
          dropped_event_count: t,
          dropped_event_reason_counts: o,
          dropped_event_name_counts: r,
          dropped_event_phase_counts: s,
        },
        i ? { dropped_event_details: i } : {},
        typeof c == "boolean" ? { consent: c } : {},
        h === void 0 ? {} : { config: h },
        p ? { is_first_visit_in_session: !0 } : {},
        v ? { is_first_consent_grant_in_session: !0 } : {},
      )),
      e
    );
  }
  function io(e) {
    var i, o;
    let n = e.testSessionContext,
      t = JSON.stringify(
        n ? [n.pixelId, n.testSessionId] : (i = e.testSessionId) != null ? i : null,
      );
    return X(e) && ((o = e.metadata) == null ? void 0 : o.consent) === !1 ? `${t}:denied` : t;
  }
  function vs(e, n) {
    var s;
    if (e.eventName !== ze) return null;
    let t = q(n),
      i = (s = t == null ? void 0 : t.pendingEvents) != null ? s : me,
      o = io(e),
      r;
    for (let d = 0; d < i.length; d += 1) {
      let a = i[d];
      a.eventName !== ze ||
        io(a) !== o ||
        tn(a, t) ||
        (r ? (to(r, a), i.splice(d, 1), (d -= 1)) : (r = a));
    }
    return r ? to(r, e) : null;
  }
  function zd(e) {
    let n = new Map();
    for (let t = 0; t < e.pendingEvents.length; t += 1) {
      let i = e.pendingEvents[t];
      if (i.eventName !== ze || tn(i, e)) continue;
      let o = io(i),
        r = n.get(o);
      r ? (to(r, i), e.pendingEvents.splice(t, 1), (t -= 1)) : n.set(o, i);
    }
  }
  function pe(e, n) {
    var c;
    if (n.length === 0) return null;
    let t = Ud(n.length, e.pixelId);
    if (!t) return null;
    let i = n.map((l) => l.eventName),
      o = n.some((l) => !en(l.eventName)),
      r = !T() || n.every(X),
      s = (c = n[0].clickContext) == null ? void 0 : c.clickId,
      d = n.every((l) => {
        var u, h;
        return (
          ((u = l.clickContext) == null ? void 0 : u.clickId) !== void 0 &&
          (!X(l) ||
            (((h = l.metadata) == null ? void 0 : h.consent) === !0 && oe(l.clickContext.clickId)))
        );
      })
        ? s
        : void 0,
      a = r
        ? { events: n.map((l) => ps(l, !1)) }
        : {
            obref: g.browserRef,
            events: n.map((l) => {
              var u;
              return ps(l, ((u = l.clickContext) == null ? void 0 : u.clickId) !== d);
            }),
            oppref: d,
            client_hints: o ? jo() : void 0,
            user: o ? jr(e.config.user, !0, e.pixelId) : void 0,
          };
    return {
      endpoint: t,
      eventsToSend: n,
      eventNames: i,
      body: JSON.stringify(a),
      omitCredentials: r,
    };
  }
  function Kd(e, { coalesceDiagnostics: n = !0 } = {}) {
    return (n && zd(e), pe(e, e.pendingEvents.slice()));
  }
  function ce(e) {
    try {
      return new Blob([e.body]).size;
    } catch (n) {
      let t = 0;
      for (let i of e.body) {
        let o = i.codePointAt(0);
        t += o < 128 ? 1 : o < 2048 ? 2 : o < 65536 ? 3 : 4;
      }
      return t;
    }
  }
  function Vt(e, n) {
    if (ce(n) <= fs) return n;
    let t = pe(e, n.eventsToSend.slice(0, 1)),
      i = 2,
      o = n.eventsToSend.length - 1;
    for (; i <= o;) {
      let r = Math.floor((i + o) / 2),
        s = pe(e, n.eventsToSend.slice(0, r));
      ce(s) <= fs ? ((t = s), (i = r + 1)) : (o = r - 1);
    }
    return t;
  }
  function Es(e) {
    return (
      e.eventName === "order_created" ||
      e.eventName === "subscription_created" ||
      e.eventName === "lead_created" ||
      e.eventName === "appointment_scheduled" ||
      e.eventName === "registration_completed" ||
      e.eventName === "trial_started"
    );
  }
  function zt(e, n) {
    let t = n.eventsToSend.filter((i) => Es(i) && !tn(i, e) && ce(pe(e, [i])) <= Ie);
    return t.length > 0 && t.length < n.eventsToSend.length ? pe(e, t) : null;
  }
  function jd(e, n) {
    let t = zt(e, n);
    return t ? ot(e, t) : Vt(e, n);
  }
  function ot(e, n) {
    var d, a;
    let t = ce(n);
    if (t <= Ie) return n;
    let i = n.eventsToSend,
      o = null,
      r = 0,
      s = 0;
    for (let c = 1; c <= i.length; c += 1) {
      if (
        c < i.length &&
        (((d = i[c].clickContext) == null ? void 0 : d.clickId) !== void 0) ==
          (((a = i[s].clickContext) == null ? void 0 : a.clickId) !== void 0)
      )
        continue;
      let l = pe(e, i.slice(s, c));
      if ((o != null || (o = l), (r += ce(l)), r >= t)) return jd(e, n);
      s = c;
    }
    if (r > Ie) {
      let c = zt(e, n);
      if (c) return ot(e, c);
    }
    return o && o.eventsToSend.length < i.length ? (ce(o) <= Ie ? o : Vt(e, o)) : Vt(e, n);
  }
  function oo(e, n = !1) {
    var o;
    let t = new Set(e.pendingEvents),
      i = !1;
    e: for (; T();) {
      if (H() === !1) return ($(), i);
      let r = e.pendingEvents.filter((d) => t.has(d) && !X(d) && !tn(d, e)),
        s = pe(e, r);
      if (!s) return i;
      for (n && (s = (o = zt(e, s)) != null ? o : s), s = ot(e, s); ;) {
        if (!T()) return i;
        if (H() === !1) return ($(), i);
        if (s.eventsToSend.length === 1 && ce(s) > Ie) {
          t.delete(s.eventsToSend[0]);
          continue e;
        }
        if (ce(s) <= Ie && Ut(s.endpoint, s.body)) break;
        if ((H() === !1 && $(), !T())) return i;
        let d = zt(e, s);
        if (d) {
          s = ot(e, d);
          continue;
        }
        if (s.eventsToSend.length === 1 || !T()) return i;
        s = pe(e, s.eventsToSend.slice(0, Math.floor(s.eventsToSend.length / 2)));
      }
      for (let d of s.eventsToSend) t.delete(d);
      (it(e, s.eventsToSend), (i = !0));
    }
    return i;
  }
  function gs(e, n) {
    n.eventsToSend.length < e.pendingEvents.length && oo(e);
  }
  function Ss(e, n) {
    let t;
    do ((t = e.pendingEvents.length), $d(e, n));
    while (
      (n == null ? void 0 : n.preferBeacon) === !0 &&
      !so(e) &&
      e.pendingEvents.length > 0 &&
      e.pendingEvents.length < t
    );
  }
  function Gd(e, n, t) {
    if (typeof fetch != "function") return;
    let i = pe(
      e,
      n.eventsToSend.filter((s) => X(s) && !tn(s, e)),
    );
    if (!i) return;
    let o = i.eventsToSend;
    for (let s of o) e.transport.credentiallessEventsInFlight.add(s);
    V(g, "credentialless queue flush started", {
      reason: t,
      eventCount: o.length,
      eventNames: i.eventNames,
    });
    let r;
    try {
      r = fetch(i.endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: i.body,
        keepalive: !0,
        credentials: "omit",
        mode: "no-cors",
        referrerPolicy: "no-referrer",
      });
    } catch (s) {
      for (let d of o) e.transport.credentiallessEventsInFlight.delete(d);
      (no(o), U("fetch_failed", s, { endpoint: i.endpoint }), qt(e), te(e.pixelId));
      return;
    }
    r.then(
      () => {
        for (let s of o) {
          if (!e.transport.credentiallessEventsInFlight.delete(s)) continue;
          let d = e.pendingEvents.indexOf(s);
          d >= 0 &&
            (e.pendingEvents.splice(d, 1),
            s.consentSessionMarker &&
              zi(s.consentSessionMarker.pixelId, s.consentSessionMarker.state));
        }
        (Ve(e), e.pendingEvents.length === 0 && !so(e) ? be(e) : (hs(e), te(e.pixelId)));
      },
      (s) => {
        let d = !1;
        for (let a of o) d = e.transport.credentiallessEventsInFlight.delete(a) || d;
        (no(o), U("fetch_failed", s, { endpoint: i.endpoint }), d && (qt(e), te(e.pixelId)));
      },
    );
  }
  function Ke(e, n) {
    if (!G()) return;
    if (Sn()) {
      if ((e == null ? void 0 : e.preferBeacon) !== !0) return;
      Ue();
    }
    let t = n === void 0 ? K() : [q(n)];
    for (let i of t) i && Ss(i, e);
  }
  function $d(e, n) {
    var p, v;
    let t = e.pendingEvents,
      i = e.transport;
    if (t.length === 0) {
      (Ve(e), be(e));
      return;
    }
    if (!T() && !Bt(e)) {
      (t.splice(0, t.length), Ve(e), be(e));
      return;
    }
    if (!g.initialized) return;
    if (
      (co(e.pixelId),
      H() === !1 && $(),
      (n == null ? void 0 : n.preferBeacon) !== !0 &&
        T() &&
        t.some((f) => !en(f.eventName)) &&
        Qn(e.pixelId),
      (n == null ? void 0 : n.preferBeacon) === !0)
    )
      nn.delete(e);
    else if (T() && t.some((f) => !en(f.eventName))) {
      let f = Ko();
      if (f) {
        nn.get(e) !== f &&
          (nn.set(e, f),
          f.then(() => {
            nn.get(e) === f && (nn.delete(e), q(e.pixelId) === e && Ss(e, n));
          }));
        return;
      }
    }
    let o = Gr(e.pixelId) && t.some((f) => !en(f.eventName));
    if (
      ((e.userConfigHashingPending || o) &&
        T() &&
        !Bt(e) &&
        (n == null ? void 0 : n.preferBeacon) !== !0) ||
      !g.endpoint
    )
      return;
    let r = (n == null ? void 0 : n.preferBeacon) === !0;
    if (!r && i.nextFlushRetryAtMs != null && un() < i.nextFlushRetryAtMs) return;
    let s = so(e),
      d = Bo(e.pixelId);
    if (
      !s &&
      !r &&
      !d &&
      qo() &&
      t.some((f) => {
        var m;
        return (
          f.eventName === "page_viewed" &&
          f.optOut !== !0 &&
          !((m = f.clickContext) != null && m.clickId)
        );
      })
    )
      return;
    let a = Kd(e, { coalesceDiagnostics: !s });
    if (!a) return;
    let c = r && !a.omitCredentials,
      l = (p = n == null ? void 0 : n.reason) != null ? p : "scheduler";
    if (s) {
      if ((r && Gd(e, a, l), c)) {
        let f = pe(
          e,
          a.eventsToSend.filter((m) => !X(m)),
        );
        f && !Ut(f.endpoint, f.body) && oo(e, !0);
      }
      return;
    }
    if (!r && d && !a.omitCredentials) {
      let f = a.eventsToSend.filter((m) => !X(m));
      f.length < a.eventsToSend.length &&
        f.some((m) => !en(m.eventName)) &&
        (a = (v = pe(e, f)) != null ? v : a);
    }
    if (((a = r ? ot(e, a) : Vt(e, a)), (c = r && !a.omitCredentials), c)) {
      if (ce(a) <= Ie && Ut(a.endpoint, a.body)) {
        (V(g, "queue flushed", {
          reason: l,
          transport: "beacon",
          eventCount: a.eventsToSend.length,
          eventNames: a.eventNames,
        }),
          it(e, a.eventsToSend));
        return;
      }
      if (
        (H() === !1 && $(),
        !T() || (e.pendingEvents.some((f) => Es(f) && !tn(f, e)) && (oo(e, !0) || !T())))
      )
        return;
    }
    if (typeof fetch == "function") {
      let f = { events: new Set(a.eventsToSend) };
      ((i.activeFetchRequest = f),
        V(g, "queue flush started", {
          reason: l,
          transport: "fetch",
          eventCount: a.eventsToSend.length,
          eventNames: a.eventNames,
        }),
        Ge(null, null, function* () {
          try {
            let m =
              !r &&
              !a.omitCredentials &&
              a.eventsToSend.length <= 100 &&
              ce(a) <= Ie &&
              a.eventsToSend.some((k) => !en(k.eventName)) &&
              a.eventsToSend.every((k) => {
                var S, P;
                return (
                  !X(k) &&
                  k.shoppingRef === void 0 &&
                  k.optOut !== !0 &&
                  (en(k.eventName) ||
                    !!(
                      (P = (S = k.clickContext) == null ? void 0 : S.clickId) != null && P.trim()
                    ) ||
                    d)
                );
              })
                ? ts(e.pixelId, a.body, a.eventsToSend.length)
                : void 0;
            if (m) {
              let k = yield m;
              if ((H() === !1 && $(), i.activeFetchRequest !== f)) return;
              if (!T() || !a.eventsToSend.every((S) => e.pendingEvents.includes(S))) {
                ((i.activeFetchRequest = null), te(e.pixelId));
                return;
              }
              if (k) {
                (V(g, "queue flushed", {
                  reason: l,
                  transport: "native",
                  eventCount: a.eventsToSend.length,
                  eventNames: a.eventNames,
                }),
                  it(e, a.eventsToSend),
                  (i.activeFetchRequest = null));
                return;
              }
              V(g, "native delivery unavailable; using web transport");
            }
            let E = {
              method: "POST",
              headers: { "Content-Type": "text/plain" },
              body: a.body,
              keepalive: ce(a) <= Ie,
              credentials: a.omitCredentials ? "omit" : "include",
              mode: "no-cors",
            };
            if (
              (a.omitCredentials && (E.referrerPolicy = "no-referrer"),
              yield fetch(a.endpoint, E),
              i.activeFetchRequest !== f)
            )
              return;
            (V(g, "queue flushed", {
              reason: l,
              transport: "fetch",
              eventCount: a.eventsToSend.length,
              eventNames: a.eventNames,
            }),
              it(e, a.eventsToSend),
              (i.activeFetchRequest = null));
          } catch (m) {
            if (i.activeFetchRequest !== f) return;
            ((i.activeFetchRequest = null),
              no(a.eventsToSend),
              V(g, "queue flush failed", {
                reason: l,
                transport: "fetch",
                eventCount: a.eventsToSend.length,
                eventNames: a.eventNames,
              }),
              U("fetch_failed", m, { endpoint: a.endpoint }),
              qt(e),
              te(e.pixelId));
          }
        }),
        r && gs(e, a));
      return;
    }
    let u = !c && !a.omitCredentials && ce(a) <= Ie && Ut(a.endpoint, a.body) ? "beacon" : "none",
      h = { reason: l, transport: u, eventCount: a.eventsToSend.length, eventNames: a.eventNames };
    if (u === "none") {
      (V(g, "queue flush failed", h), qt(e), te(e.pixelId), r && a.omitCredentials && gs(e, a));
      return;
    }
    (V(g, "queue flushed", h), it(e, a.eventsToSend));
  }
  var Wd = 3e5,
    Yd = 250,
    je = new Map(),
    uo,
    Pn = !0,
    Oe;
  function Qd() {
    if (!(typeof window == "undefined" || typeof window.fetch != "function"))
      return window.fetch.bind(window);
  }
  function Xd(e) {
    return !e || typeof e != "object" || Array.isArray(e)
      ? !1
      : typeof e.automatic_advanced_matching_enabled == "boolean";
  }
  function Jd(e) {
    return `${Eo}/pixel-config/v1/${encodeURIComponent(e)}.json`;
  }
  function Kt(e) {
    (e.refreshTimeout !== void 0 && (clearTimeout(e.refreshTimeout), (e.refreshTimeout = void 0)),
      e.expiryTimeout !== void 0 && (clearTimeout(e.expiryTimeout), (e.expiryTimeout = void 0)));
  }
  function bs(e) {
    var t;
    Kt(e);
    let n = Math.max(0, ((t = e.expiresAt) != null ? t : Date.now()) - Date.now());
    ((e.refreshTimeout = setTimeout(
      () => {
        ((e.refreshTimeout = void 0), kn(e, !0));
      },
      Math.max(0, n - 3e3),
    )),
      (e.expiryTimeout = setTimeout(() => {
        ((e.expiryTimeout = void 0), (e.enabled = !1), (e.loaded = !1), Je(!1, e.pixelId), kn(e));
      }, n)),
      typeof e.refreshTimeout == "object" &&
        "unref" in e.refreshTimeout &&
        e.refreshTimeout.unref(),
      typeof e.expiryTimeout == "object" && "unref" in e.expiryTimeout && e.expiryTimeout.unref());
  }
  function on(e, n, t, i) {
    let o =
      i.retryAttempted === !0
        ? { retry_attempted: !0, retry_succeeded: n === "enabled" || n === "disabled" }
        : void 0;
    if (n === "request_failed" && e.loaded && e.expiresAt !== void 0 && e.expiresAt > Date.now()) {
      o && ao(n, e.pixelId, o);
      return;
    }
    let r = !e.loaded || e.enabled !== t;
    ((e.enabled = t),
      (e.loaded = !0),
      (e.expiresAt = Date.now() + Wd),
      Je(e.enabled && Pn, e.pixelId),
      (r || o) && ao(n, e.pixelId, o),
      bs(e));
  }
  function rn(e, n) {
    return e.activeLoad === n && Pn;
  }
  function Cs(e, n) {
    return !rn(e, n) || n.retryAttempted
      ? !1
      : ((n.retryAttempted = !0),
        (n.retryTimeout = setTimeout(() => {
          ((n.retryTimeout = void 0),
            rn(e, n) &&
              ((n.abortController =
                typeof AbortController == "function" ? new AbortController() : void 0),
              Is(e, n)));
        }, Yd)),
        !0);
  }
  function Is(e, n) {
    return Ge(this, null, function* () {
      let t = n.abortController,
        i;
      try {
        let o = Qd();
        if (!o) {
          rn(e, n) && on(e, "request_failed", !1, n);
          return;
        }
        let r = new Promise((c, l) => {
            i = setTimeout(() => {
              (t == null || t.abort(), l(new Error("Automatic matching config request timed out")));
            }, 3e3);
          }),
          s = yield Promise.race([
            o(Jd(e.pixelId), {
              method: "GET",
              credentials: "omit",
              mode: "cors",
              referrerPolicy: "no-referrer",
              signal: t == null ? void 0 : t.signal,
            }),
            r,
          ]);
        if (!rn(e, n)) return;
        if (s.status === 404) {
          on(e, "not_found", !1, n);
          return;
        }
        if (!s.ok) {
          if ((s.status === 408 || (s.status >= 500 && s.status < 600)) && Cs(e, n)) return;
          on(e, "request_failed", !1, n);
          return;
        }
        let d;
        try {
          d = yield s.json();
        } catch (c) {
          rn(e, n) && on(e, "invalid", !1, n);
          return;
        }
        if (!rn(e, n)) return;
        if (!Xd(d)) {
          on(e, "invalid", !1, n);
          return;
        }
        let a = d.automatic_advanced_matching_enabled;
        on(e, a ? "enabled" : "disabled", a, n);
      } catch (o) {
        rn(e, n) && !Cs(e, n) && on(e, "request_failed", !1, n);
      } finally {
        (i !== void 0 && clearTimeout(i),
          e.activeLoad === n && n.retryTimeout === void 0 && (e.activeLoad = void 0));
      }
    });
  }
  function kn(e, n = !1) {
    if (
      !Pn ||
      (e.loaded && !n) ||
      e.activeLoad ||
      (e.expiresAt !== void 0 &&
        typeof document != "undefined" &&
        document.visibilityState === "hidden")
    )
      return;
    let t = {
      abortController: typeof AbortController == "function" ? new AbortController() : void 0,
    };
    ((e.activeLoad = t), Is(e, t));
  }
  function ks(e) {
    var n, t, i;
    (((n = e.activeLoad) == null ? void 0 : n.retryTimeout) !== void 0 &&
      (clearTimeout(e.activeLoad.retryTimeout), (e.activeLoad.retryTimeout = void 0)),
      (i = (t = e.activeLoad) == null ? void 0 : t.abortController) == null || i.abort(),
      (e.activeLoad = void 0));
  }
  function co(e) {
    let n = je.get(e);
    !(n != null && n.loaded) ||
      n.expiresAt === void 0 ||
      n.expiresAt > Date.now() ||
      (Kt(n), (n.enabled = !1), (n.loaded = !1), Je(!1, n.pixelId), kn(n));
  }
  function fo() {
    if (typeof document != "undefined" && document.visibilityState !== "hidden")
      for (let e of je.values()) {
        co(e.pixelId);
        let n = e.loaded && e.expiresAt !== void 0 && e.expiresAt - Date.now() <= 3e3;
        kn(e, n);
      }
  }
  function Zd() {
    typeof document == "undefined" ||
      Oe === document ||
      (Oe == null || Oe.removeEventListener("visibilitychange", fo),
      document.addEventListener("visibilitychange", fo),
      (Oe = document));
  }
  function Ps(e, n) {
    uo === void 0 && (uo = e);
    let t = je.get(e);
    (t || ((t = { pixelId: e, enabled: !1, loaded: !1 }), je.set(e, t)),
      (Pn = n !== !1),
      Zd(),
      kn(t));
  }
  function In(e) {
    if (((Pn = e), !e)) {
      for (let n of je.values()) (Je(!1, n.pixelId), ks(n), Kt(n));
      return;
    }
    for (let n of je.values())
      (n.loaded &&
        n.expiresAt !== void 0 &&
        n.expiresAt <= Date.now() &&
        ((n.enabled = !1), (n.loaded = !1)),
        Je(n.loaded && n.enabled, n.pixelId),
        n.loaded ? bs(n) : kn(n));
  }
  function Ms() {
    for (let e of je.values()) (ks(e), Kt(e), Je(!1, e.pixelId));
    (je.clear(),
      Oe == null || Oe.removeEventListener("visibilitychange", fo),
      (Oe = void 0),
      (uo = void 0),
      (Pn = !0));
  }
  var Ns = "oai::diagnostic";
  function ec(e) {
    return !!e && typeof e == "object" && !Array.isArray(e);
  }
  function nc(e) {
    return ec(e) && e.debug !== void 0
      ? typeof e.debug == "boolean"
        ? e.debug
        : !0
      : !!g.config.debug;
  }
  function jt(e, n, t, i) {
    n.length === 0 ||
      (e === "init" && !t) ||
      Do({ command: e, issues: n, eventName: i }, { details: t });
  }
  function As(e, n, t) {
    U(e, void 0, { command: "init", issues: n }, { debug: t });
  }
  function go(e) {
    !g.initialized || !T() || te(e);
  }
  function po(e, n) {
    n ? (e.config.user = n) : delete e.config.user;
  }
  function Os() {
    for (let e of K())
      ((e.userConfigUpdateRevision += 1),
        (e.userConfigHashingPending = !1),
        (e.userHashingPendingCounts = {}),
        delete e.userHashingPendingPromises);
    g.userConfigHashingPending = !1;
  }
  function tc(e, n, t) {
    var s;
    let i = ++e.userConfigUpdateRevision,
      o = ut(n, (d, a) => {
        if (!(i !== e.userConfigUpdateRevision || q(e.pixelId) !== e)) {
          if ((delete e.userHashingPendingCounts[d], a.hash)) {
            let c = ge(
              { [a.field]: a.hash },
              a.phoneNumberWithPlusHash
                ? { phone_number_with_plus_sha256: a.phoneNumberWithPlusHash }
                : {},
            );
            po(e, Object.assign({}, e.config.user, c));
          }
          Dr(e.pixelId, d);
        }
      });
    if (
      (po(e, o.user),
      (e.userHashingPendingCounts = (s = o.pendingHashCounts) != null ? s : {}),
      (e.userHashingPendingPromises = o.pendingHashPromises),
      Fr(e.pixelId),
      !o.pending)
    ) {
      ((e.userConfigHashingPending = !1), e === q() && (g.userConfigHashingPending = !1));
      return;
    }
    ((e.userConfigHashingPending = !0), e === q() && (g.userConfigHashingPending = !0));
    let r = () => {
      i !== e.userConfigUpdateRevision ||
        q(e.pixelId) !== e ||
        ((e.userConfigHashingPending = !1),
        (e.userHashingPendingCounts = {}),
        delete e.userHashingPendingPromises,
        e === q() && (g.userConfigHashingPending = !1),
        go(e.pixelId));
    };
    o.pending
      .then((d) => {
        i !== e.userConfigUpdateRevision || q(e.pixelId) !== e || po(e, d);
      })
      .catch((d) => {
        i !== e.userConfigUpdateRevision ||
          q(e.pixelId) !== e ||
          U("user_identifier_hash_failed", d, { command: "init" }, { debug: t });
      })
      .then(r, r);
  }
  function ic(e) {
    var u, h, p, v, f, m;
    let n = nc(e),
      t = K(),
      i =
        (p = (h = (u = t[0]) == null ? void 0 : u.pixelId) != null ? h : g.pixelId) != null
          ? p
          : g.config.pixelId,
      o = ds(e, i);
    if ((n && jt("init", o, n), !e || typeof e != "object" || Array.isArray(e))) {
      As("init_invalid_config", o, n);
      return;
    }
    let r = e,
      s = r.pixelId,
      d = s === void 0 ? i : s;
    if (!d || typeof d != "string") {
      As("init_invalid_pixel_id", o, n);
      return;
    }
    let a = q(d);
    !a &&
      t.length === 0 &&
      g.config.pixelId !== void 0 &&
      g.config.pixelId !== d &&
      delete g.config.user;
    let c = a != null ? a : wo(d),
      l = Object.prototype.hasOwnProperty.call(r, "user");
    if (
      ((c.config.pixelId = d),
      (c.config.debug =
        typeof r.debug == "boolean"
          ? r.debug
          : !!((v = c.config.debug) != null ? v : g.config.debug)),
      l && tc(c, r.user, n),
      (g.pixelId = (f = q()) == null ? void 0 : f.pixelId),
      (g.endpoint = (m = g.endpoint) != null ? m : st),
      H() === !1 && $(),
      T())
    ) {
      if (((c.shoppingRef = Wi(c)), !a))
        for (let E of c.pendingEvents) E.shoppingRef = Yi(c, E.eventName);
      (oe(r.oppref) && ((g.explicitClickId = r.oppref), ie(fe, r.oppref, 720 * 60 * 60)), ai());
    }
    ((!g.initialized || Sn()) && Gi(() => ws(c, !a))) || ws(c, !a);
  }
  function ws(e, n) {
    var t, i;
    if ((H() === !1 && $(), (g.initialized = !0), T())) {
      ((g.clickId = lt(g.clickId)), (g.browserRef = (t = g.browserRef) != null ? t : $i()));
      for (let o of e.pendingEvents)
        (i = o.clickContext) != null || (o.clickContext = { clickId: g.clickId });
    } else ((g.clickId = void 0), (g.explicitClickId = void 0), (g.browserRef = void 0), Ft());
    (Ps(e.pixelId, g.consent), n && Fs(e), Ls(e, !0), go(e.pixelId));
  }
  function Rs(e) {
    if (!(typeof e != "string" || e.length === 0))
      try {
        let n = new URL(e);
        return n.protocol === "file:"
          ? "file://"
          : n.protocol === "about:" && n.pathname === "blank"
            ? "about:blank"
            : n.protocol === "data:"
              ? "data:"
              : n.protocol === "content:"
                ? "content://"
                : n.protocol !== "http:" && n.protocol !== "https:"
                  ? void 0
                  : n.hostname
                    ? `${n.origin}${n.pathname}`
                    : void 0;
      } catch (n) {
        return;
      }
  }
  function oc() {
    var e;
    return typeof window == "undefined"
      ? void 0
      : Rs((e = window.location) == null ? void 0 : e.href);
  }
  function rc() {
    return typeof document == "undefined" ? void 0 : Rs(document.referrer);
  }
  function sc(e, n, t) {
    Ds(e, n, t, K());
  }
  function ac(e, n, t, i) {
    if (typeof e != "string" || e.length === 0) {
      jt("measure", ["measureSingle.pixelId should be a non-empty string."], !!g.config.debug, n);
      return;
    }
    let o = q(e);
    if (!o) {
      jt(
        "measure",
        ["measureSingle.pixelId must identify an initialized pixel."],
        !!g.config.debug,
        n,
      );
      return;
    }
    Ds(n, t, i, [o]);
  }
  function Ds(e, n, t, i) {
    let o = us(e, n),
      { issues: r, diagnosticReason: s, diagnosticDetail: d } = cs(e, o, t);
    if (r.length > 0) {
      (jt("measure", r, !!g.config.debug, e), s && dc(s, e, i, d));
      return;
    }
    typeof e != "string" ||
      e.length === 0 ||
      (H() === !1 && $(),
      T() && Qn(i.length === 1 ? i[0].pixelId : void 0),
      Hs(e, o != null && typeof o == "object" && !Array.isArray(o) ? o : void 0, t, i));
  }
  function Fs(e) {
    e.sdkInitQueued ||
      !T() ||
      ((e.sdkInitQueued = !0), Hs("openai::sdk_init", { type: "sdk_lifecycle" }, void 0, [e]));
  }
  function Ls(e, n) {
    if (!g.initialized) return;
    let t = T(),
      i = Xr(e.pixelId, t, n);
    i &&
      (rt(
        {
          eventName: Ns,
          testSessionId: null,
          metadata: Object.assign(
            {
              type: "diagnostic",
              schema_version: 1,
              consent: t,
              dropped_event_count: 0,
              dropped_event_reason_counts: {},
              dropped_event_name_counts: {},
              dropped_event_phase_counts: {},
            },
            i.isFirstVisit ? { is_first_visit_in_session: !0 } : {},
            i.isFirstConsentGrant ? { is_first_consent_grant_in_session: !0 } : {},
          ),
          eventId: J(),
          time: Date.now(),
          consentSessionMarker: {
            pixelId: e.pixelId,
            state:
              i.isFirstVisit && i.isFirstConsentGrant ? "g" : i.isFirstConsentGrant ? "c" : "v",
            revocableGrant: n && g.consent === null && i.isFirstConsentGrant,
          },
        },
        e,
      ),
      (!t || !n) && Ke(void 0, e.pixelId));
  }
  function dc(e, n, t, i) {
    if (!T()) return;
    let o = Ht(n),
      r = g.initialized ? "after_init" : "before_init",
      s = J(),
      d = Date.now(),
      a = Zn(d),
      c = (l) => ({
        testSessionContext: a,
        eventName: Ns,
        metadata: Object.assign(
          {
            type: "diagnostic",
            schema_version: i ? 2 : 1,
            dropped_event_count: 1,
            dropped_event_reason_counts: { [e]: 1 },
            dropped_event_name_counts: { [o]: 1 },
            dropped_event_phase_counts: { [r]: 1 },
          },
          i
            ? { dropped_event_details: [{ reason: e, code: i.code, field: i.field, count: 1 }] }
            : {},
        ),
        eventId: l,
        time: d,
      });
    if (t.length === 0) {
      rt(c(s));
      return;
    }
    for (let l of t) rt(c(l === t[0] ? s : J()), l);
  }
  function Hs(e, n, t, i = K()) {
    var c;
    if (!T()) {
      V(g, "event dropped because consent is not granted", {
        eventName: e,
        initialized: g.initialized,
        consent: g.consent,
      });
      return;
    }
    let o = t && typeof t == "object" ? ((c = t.event_id) != null ? c : t.eventId) : void 0,
      r = t && typeof t == "object" ? t.custom_event_name : void 0,
      s = t && typeof t == "object" ? t.opt_out : void 0,
      d = Date.now(),
      a = {
        testSessionContext: Zn(d),
        eventName: e,
        metadata: n,
        sourceUrl: oc(),
        referrerUrl: rc(),
        eventId: typeof o == "string" && o.length > 0 ? o : J(),
        customEventName: e === "custom" && typeof r == "string" && r.length > 0 ? r : void 0,
        optOut: typeof s == "boolean" ? s : void 0,
        time: d,
      };
    if (i.length === 0) {
      rt(a);
      return;
    }
    for (let l of i) {
      let u = Object.assign({}, a);
      ((u.shoppingRef = Yi(l, e)), rt(u, l));
    }
  }
  function rt(e, n) {
    var o, r, s, d;
    (n && wn(e, n.pixelId),
      g.initialized &&
        T() &&
        !Sn() &&
        ((g.clickId = (o = g.clickId) != null ? o : lt()),
        (r = e.clickContext) != null || (e.clickContext = { clickId: g.clickId })));
    let t = (s = n == null ? void 0 : n.pendingEvents) != null ? s : me,
      i = (d = vs(e, n == null ? void 0 : n.pixelId)) != null ? d : e;
    (i === e && t.push(e),
      V(g, "event queued", {
        eventName: i.eventName,
        eventId: i.eventId,
        pendingEventCount: t.length,
        initialized: g.initialized,
      }),
      !(!g.initialized || !n) && te(n.pixelId));
  }
  function cc(e) {
    if (typeof e != "boolean") return;
    let n = !T() || H() === !1;
    if (
      (n && T() && $(), Uo(e), (g.consent = e), In(e), V(g, "consent updated", { consent: e }), !e)
    ) {
      ($(), Ke({ preferBeacon: !0, reason: "consent_denied" }));
      return;
    }
    if (H() !== !1) for (let t of K()) t.shoppingRef = Wi(t);
    if ((g.initialized && ai(), Sn())) {
      fn() && Ue();
      return;
    }
    (n && g.initialized && Gi(Ts)) || Ts();
  }
  function Ts() {
    var e, n, t;
    if ((H() === !1 && $(), !!T())) {
      g.clickId = lt(g.clickId);
      for (let i of K()) {
        for (let o of i.pendingEvents)
          ((e = o.clickContext) != null || (o.clickContext = { clickId: g.clickId }),
            (n = o.consentSessionMarker) != null &&
              n.revocableGrant &&
              (o.consentSessionMarker.revocableGrant = !1));
        Ls(i, !1);
      }
      if (g.initialized) {
        g.browserRef = (t = g.browserRef) != null ? t : $i();
        for (let i of K()) Fs(i);
      }
      go();
    }
  }
  function sn(e, ...n) {
    if (typeof e == "string")
      switch (e) {
        case "init":
        case "initialize":
          ic(n[0]);
          break;
        case "consent":
          cc(n[0]);
          break;
        case "measure":
          sc(n[0], n[1], n[2]);
          break;
        case "measureSingle":
          ac(n[0], n[1], n[2], n[3]);
          break;
        default:
          break;
      }
  }
  var Gt = "oaiq",
    xs = !1,
    Us = !1;
  function uc(e) {
    if (xs) return;
    let n = e.window,
      t = e.document,
      i = (s) => {
        (Ue(),
          V(g, "lifecycle flush requested", {
            reason: s,
            pendingEventCount: K().reduce((d, a) => d + a.pendingEvents.length, 0),
          }),
          Ke({ preferBeacon: !0, reason: s }));
      },
      o = new Map(),
      r = !1;
    (n &&
      typeof n.addEventListener == "function" &&
      (n.addEventListener("pagehide", () => {
        (o.clear(), i("pagehide"));
        for (let s of K()) {
          let d = s.transport.activeFetchRequest;
          d && [...d.events].some((a) => !X(a)) && o.set(s.pixelId, d);
        }
      }),
      n.addEventListener("pageshow", (s) => {
        if ((s == null ? void 0 : s.persisted) === !0) {
          ns();
          for (let d of K()) {
            let a = o.get(d.pixelId);
            a &&
              d.transport.activeFetchRequest === a &&
              ((d.transport.activeFetchRequest = null), te(d.pixelId));
          }
        }
        o.clear();
      }),
      n.addEventListener("beforeunload", () => i("beforeunload")),
      (r = !0)),
      t &&
        typeof t.addEventListener == "function" &&
        (t.addEventListener("visibilitychange", () => {
          t.visibilityState === "hidden" && i("visibilitychange_hidden");
        }),
        (r = !0)),
      (xs = r));
  }
  function fc(e) {
    if (Us) return;
    let n = e.window;
    !n ||
      typeof n.addEventListener != "function" ||
      (n.addEventListener("storage", (t) => {
        let i = t;
        (i == null ? void 0 : i.key) !== Mn ||
          i.newValue !== "false" ||
          (In(!1),
          $(),
          V(g, "consent revoked from persisted storage"),
          Ke({ preferBeacon: !0, reason: "consent_storage_denied" }));
      }),
      (Us = !0));
  }
  (function (n) {
    var c, l, u, h;
    if (!n) return;
    uc(n);
    let t = n.window && typeof n.window == "object" ? n.window : null,
      i = n[Gt],
      o = t ? t[Gt] : void 0,
      r = i != null ? i : o;
    if ((i != null && i.__oaiqInitialized) || (o != null && o.__oaiqInitialized)) return;
    es();
    let s = [i, o].filter((p) => !!p),
      d = [];
    for (let p of s) {
      if (Array.isArray(p)) {
        d = p;
        break;
      }
      if (Array.isArray(p == null ? void 0 : p.q)) {
        d = p.q;
        break;
      }
      if (Array.isArray(p == null ? void 0 : p.queue)) {
        d = p.queue;
        break;
      }
    }
    ((g.consent = H()),
      $r(),
      Ms(),
      ys(),
      Os(),
      To(),
      (g.initialized = !1),
      (g.pixelId =
        typeof ((c = r == null ? void 0 : r.config) == null ? void 0 : c.pixelId) == "string"
          ? r.config.pixelId
          : void 0),
      (g.endpoint = st),
      (g.config = {
        pixelId:
          typeof ((l = r == null ? void 0 : r.config) == null ? void 0 : l.pixelId) == "string"
            ? r.config.pixelId
            : void 0,
        debug: !!((u = r == null ? void 0 : r.config) != null && u.debug),
        user: ft((h = r == null ? void 0 : r.config) == null ? void 0 : h.user),
      }),
      (g.clickId = void 0),
      (g.explicitClickId = void 0),
      (g.nativeClickId = void 0),
      (g.shoppingCookieRevoked = !1),
      (g.browserRef = void 0),
      me.splice(0, me.length),
      g.consent === !1 && (Lt(), et()),
      fc(n),
      typeof window != "undefined" && typeof window.addEventListener == "function" && Vo($));
    let a = (...p) => {
      let [v, ...f] = p;
      typeof v == "string" && sn(v, ...f);
    };
    ((a.q = []),
      (a.queue = a.q),
      (a.config = g.config),
      (a.loaded = !0),
      (a.version = ke),
      (a.__oaiqInitialized = !0),
      (a.measure = (p, v, f) => sn("measure", p, v, f)),
      (a.measureSingle = (p, v, f, m) => sn("measureSingle", p, v, f, m)),
      (a.init = (p) => sn("init", p)),
      (a.consent = (p) => sn("consent", p)),
      (n[Gt] = a),
      t && t !== n && (t[Gt] = a));
    for (let p = 0; p < d.length; p += 1) {
      let v = d[p],
        f = Array.isArray(v) ? v : Array.from(v || []);
      if (f.length === 0) continue;
      let [m, ...E] = f;
      typeof m == "string" && sn(m, ...E);
    }
  })(Ro());
})();
