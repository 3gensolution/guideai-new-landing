"use client";

import "@splidejs/react-splide/css/core";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import { AutoScroll } from "@splidejs/splide-extension-auto-scroll";
import Image from "next/image";
import { Container } from "./primitives";

/* ------------------------------------------------------------------ */
/* Logo wall — software examples strip.                                */
/*                                                                     */
/* These are examples of software teams can document and teach with     */
/* 3Guide. They are not customer logos or claims of formal integration. */
/* ------------------------------------------------------------------ */

const logos = [
  { name: "AWS", src: "/logos/aws.svg" },
  { name: "Google", src: "/logos/google.svg" },
  { name: "Jira", src: "/logos/jira.svg" },
  { name: "HubSpot", src: "/logos/hubspot.svg" },
  { name: "Salesforce", src: "/logos/salesforce.svg" },
  { name: "QuickBooks", src: "/logos/quickbooks.svg" },
  { name: "Sage", src: "/logos/sage.svg" },
  { name: "Odoo", src: "/logos/odoo.svg" },
  { name: "Zendesk", src: "/logos/zendesk.svg" },
  { name: "Zoho", src: "/logos/zoho.svg" },
  { name: "ServiceNow", src: "/logos/servicenow.svg" },
  { name: "Intercom", src: "/logos/intercom.svg" },
];

function LogoRail({
  items,
  speed,
  label,
}: {
  items: typeof logos;
  speed: number;
  label: string;
}) {
  return (
    <Splide
      aria-label={label}
      extensions={{ AutoScroll }}
      options={{
        type: "loop",
        drag: "free",
        focus: "center",
        autoWidth: true,
        gap: "2rem",
        arrows: false,
        pagination: false,
        autoScroll: {
          speed,
          pauseOnHover: true,
          pauseOnFocus: true,
        },
        breakpoints: {
          640: {
            gap: "1.25rem",
          },
        },
      }}
      className="logo-wall mt-0"
    >
      {items.map((logo) => (
        <SplideSlide
          key={`${label}-${logo.name}`}
          className="!flex !w-auto items-center justify-center"
          title={`${logo.name} example`}
        >
          <Image
            src={logo.src}
            alt={logo.name}
            width={140}
            height={40}
            className="h-7 w-auto max-w-[7.5rem] object-contain opacity-80 transition hover:opacity-100 sm:h-8 sm:max-w-[8.5rem]"
          />
        </SplideSlide>
      ))}
    </Splide>
  );
}

export function LogoWall({
  headline = "Works with the software your business already uses",
}: {
  headline?: string;
}) {
  return (
    <section className="border-y border-slate-200/70 bg-canvas-deep py-14 sm:py-16">
      <Container>
        <h2 className="text-center text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
          {headline}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-slate-500">
          Capture workflows in the browser, whether it&apos;s your own product or
          a business system your team uses every day.
        </p>
        <div className="mt-8 overflow-hidden sm:mt-9">
          <LogoRail items={logos} speed={0.7} label="Software examples moving left" />
          <p className="mt-5 text-center text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">
            Drag to explore the tools your teams already use
          </p>
        </div>
      </Container>
    </section>
  );
}
