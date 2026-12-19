"use client";

import Script from "next/script";
import { useRef } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (element: HTMLElement, options: Record<string, unknown>) => string;
    };
  }
}

export function Turnstile({ siteKey, onToken }: { siteKey: string; onToken: (token: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const rendered = useRef(false);
  return (
    <>
      <div ref={box} />
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => {
          if (!box.current || rendered.current) return;
          rendered.current = true;
          window.turnstile?.render(box.current, {
            sitekey: siteKey,
            callback: onToken,
            "expired-callback": () => onToken(""),
          });
        }}
      />
    </>
  );
}
