"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import Script from "next/script";

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement;
      }) => void;
    };
  }
}

export const CALENDLY_URL = "https://calendly.com/3gensolutions/30min";

export function DemoBookingLink({ label = "Talk to us" }: { label?: string }) {
  return (
    <Link
      href="/book-a-demo"
      className="group mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold text-purple-700 transition-colors hover:text-purple-500"
    >
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      {label}
    </Link>
  );
}

export function CalendlyEmbed() {
  const widgetRef = useRef<HTMLDivElement>(null);
  const initializeWidget = useCallback(() => {
    if (!window.Calendly || !widgetRef.current) return;

    widgetRef.current.replaceChildren();
    window.Calendly.initInlineWidget({
      url: `${CALENDLY_URL}?hide_gdpr_banner=1`,
      parentElement: widgetRef.current,
    });
  }, []);

  useEffect(() => {
    initializeWidget();
  }, [initializeWidget]);

  return (
    <>
      <div
        ref={widgetRef}
        data-url={`${CALENDLY_URL}?hide_gdpr_banner=1`}
        className="calendly-inline-widget h-[680px] w-full sm:h-[800px]"
      />
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="afterInteractive"
        onLoad={initializeWidget}
      />
    </>
  );
}
