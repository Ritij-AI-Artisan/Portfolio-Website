"use client";

import { useEffect, useRef, useState } from "react";

const CAL_LINK = "ritij-srivastava-zuk5qy/30min";
const NAMESPACE = "book30";
const EMBED_SRC = "https://app.cal.com/embed/embed.js";

type CalApi = ((...args: unknown[]) => void) & {
  ns: Record<string, (...args: unknown[]) => void>;
  loaded?: boolean;
  q?: unknown[];
};

declare global {
  interface Window {
    Cal?: CalApi;
  }
}

// Official Cal.com loader: queues calls until embed.js arrives.
function loadCal() {
  if (window.Cal) return;
  /* eslint-disable */
  (function (C: any, A: string, L: string) {
    const p = function (a: any, ar: any) { a.q.push(ar); };
    const d = C.document;
    C.Cal = C.Cal || function () {
      const cal = C.Cal;
      const ar = arguments;
      if (!cal.loaded) {
        cal.ns = {};
        cal.q = cal.q || [];
        d.head.appendChild(d.createElement("script")).src = A;
        cal.loaded = true;
      }
      if (ar[0] === L) {
        const api: any = function () { p(api, arguments); };
        const namespace = ar[1];
        api.q = api.q || [];
        if (typeof namespace === "string") {
          cal.ns[namespace] = cal.ns[namespace] || api;
          p(cal.ns[namespace], ar);
          p(cal, ["initNamespace", namespace]);
        } else p(cal, ar);
        return;
      }
      p(cal, ar);
    };
  })(window, EMBED_SRC, "init");
  /* eslint-enable */
}

function trackingParams() {
  const out: Record<string, string> = {};
  const params = new URLSearchParams(window.location.search);
  params.forEach((value, key) => {
    if (key.startsWith("utm_")) out[key] = value;
  });
  return out;
}

export default function CalEmbed() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const started = useRef(false);

  useEffect(() => {
    if (!visible || !hostRef.current || started.current) return;
    started.current = true;
    loadCal();
    const Cal = window.Cal!;
    Cal("init", NAMESPACE, { origin: "https://app.cal.com" });
    const api = Cal.ns[NAMESPACE];
    api("inline", {
      elementOrSelector: hostRef.current,
      calLink: CAL_LINK,
      config: { layout: "month_view", theme: "light", ...trackingParams() },
    });
    api("ui", {
      theme: "light",
      layout: "month_view",
      hideEventTypeDetails: false,
      cssVarsPerTheme: { light: { "cal-brand": "#E85D04" } },
    });
    api("on", { action: "linkReady", callback: () => setReady(true) });
  }, [visible]);

  return (
    <div className="relative">
      {!ready && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-[22px] bg-white" aria-hidden>
          <span className="w-8 h-8 rounded-full border-2 border-[#E4DED4] border-t-[#E85D04] animate-spin" />
          <span className="font-mono text-xs text-[#8C8580]">Loading calendar…</span>
        </div>
      )}
      <div ref={hostRef} className="w-full min-h-[560px]" />
    </div>
  );
}
