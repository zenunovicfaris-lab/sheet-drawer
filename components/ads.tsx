"use client";
import { useEffect, useRef } from "react";
import { SITE } from "@/lib/site";

type Fc = { callbackQueue: (() => void)[]; showRevocationMessage?: () => void };
/** Opens Google's consent message again. It exists only where Google shows one; elsewhere nothing happens. */
export function CookieSettings() {
  return <button type="button" className="plain" onClick={() => { const w = window as unknown as { googlefc?: Fc }; w.googlefc = w.googlefc ?? { callbackQueue: [] }; w.googlefc.callbackQueue = w.googlefc.callbackQueue ?? []; w.googlefc.callbackQueue.push(() => w.googlefc?.showRevocationMessage?.()); }}>Cookie settings</button>;
}

/** One ad in a space that is reserved in advance, so nothing jumps. Draws nothing until the unit id is set in lib/site.ts. */
export function Ad({ unit }: { unit: keyof typeof SITE.ads }) {
  const slot = SITE.live && SITE.adsense ? SITE.ads[unit] : "", done = useRef(false);
  useEffect(() => { if (slot && !done.current) { done.current = true; try { ((window as unknown as { adsbygoogle: object[] }).adsbygoogle ??= []).push({}); } catch {} } }, [slot]);
  if (!slot) return null;
  return <aside className="wrap ad" aria-label="Advertisement"><small>Advertisement</small><ins className="adsbygoogle" style={{ display: "block" }} data-ad-client={SITE.adsense} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" /></aside>;
}
