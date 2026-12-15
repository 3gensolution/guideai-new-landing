import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { HeroStreaks } from "@/components/marketing/hero-streaks";
import { Footer } from "@/components/footer";
import { FaqSection } from "@/components/marketing/faq";
import { CtaBanner } from "@/components/marketing/cta-banner";
import { ProductStrip } from "@/components/marketing/product-strip";
import {
  Container,
  Section,
  SectionHeading,
} from "@/components/marketing/primitives";
import { DASHBOARD_URL } from "@/lib/site";
import { DemoGuideProEmbed } from "@/components/marketing/demo-guide-embed";

type VisualCardData = {
  src: string;
  alt: string;
  label: string;
  title: string;
  description?: string;
};

const outputs: VisualCardData[] = [
  {
    src: "/guide-pro-help-center-ai.png",
    alt: "AI-generated help center interface",
    label: "INTERACTIVE DEMOS",
    title: "Let people explore",
    description: "A safe, clickable copy of your product.",
  },
  {
    src: "/guide-pro-video-ai.png",
    alt: "AI-generated workflow video interface",
    label: "WORKFLOW VIDEO",
    title: "Watch it. Learn it. Repeat it.",
    description: "Turn a recorded workflow into a clear video people can watch anywhere.",
  },
  {
    src: "/guide-pro-document-ai.png",
    alt: "AI-generated step-by-step document interface",
    label: "STEP-BY-STEP DOCUMENT",
    title: "Step-by-step documents",
    description: "Give people the exact steps, written clearly and ready to reuse.",
  },
  {
    src: "/docs/extension/company-workflows.png",
    alt: "GuideAI company workflows screen",
    label: "HELP CENTER",
    title: "Help people self-serve",
    description: "Put the right workflow where people already go to learn.",
  },
];

const process: VisualCardData[] = [
  {
    src: "/docs/extension/guide-pro.png",
    alt: "Guide Pro browser recorder",
    label: "01 · CAPTURE",
    title: "Start with the real workflow",
    description: "Record in the browser, upload a video, or use screenshots.",
  },
  {
    src: "/guide-pro-edit.png",
    alt: "Guide Pro editing workspace",
    label: "02 · SHAPE",
    title: "Make every step clear",
    description: "Let AI help with the copy, motion, and narration.",
  },
  {
    src: "/guide-pro-img.png",
    alt: "Guide Pro published demo library",
    label: "03 · SHARE",
    title: "Put it where people need it",
    description: "Publish, embed, document, or send it to your team.",
  },
];

const distribution: VisualCardData[] = [
  {
    src: "/guide-pro-img.png",
    alt: "Published Guide Pro demos",
    label: "WEBSITE",
    title: "Embed it",
    description: "Let buyers try before they talk to sales.",
  },
  {
    src: "/guide-pro-edit.png",
    alt: "Guide Pro interactive guide editor",
    label: "HELP CENTER",
    title: "Document it",
    description: "Give customers a guide they can replay.",
  },
  {
    src: "/docs/extension/company-workflows.png",
    alt: "GuideAI workflow guidance screen",
    label: "YOUR TEAM",
    title: "Guide it",
    description: "Keep the approved process close to the work.",
  },
];

const useCases: VisualCardData[] = [
  {
    src: "/guide-pro-img.png",
    alt: "Guide Pro demo library for sales",
    label: "SALES",
    title: "Demo without a call",
    description: "Let prospects explore your product before the meeting.",
  },
  {
    src: "/guide-studio-polish.png",
    alt: "Polished GuideAI product video",
    label: "MARKETING",
    title: "Launch content at scale",
    description: "Turn a workflow into a polished video in minutes.",
  },
  {
    src: "/guide-pro-edit.png",
    alt: "Guide Pro step-by-step editor",
    label: "CUSTOMER SUCCESS",
    title: "Guide customers to success",
    description: "Replace repeat training calls with replayable guidance.",
  },
  {
    src: "/docs/extension/company-workflows.png",
    alt: "GuideAI company workflow builder",
    label: "L&D",
    title: "Train your team in minutes",
    description: "Record the process once and keep the approved version close.",
  },
];

const faqItems = [
  {
    question: "Do viewers need an account or access to our product?",
    answer:
      "No. Guide Pro demos are self-contained copies of your product. Anyone with the link can explore them without logging in or touching real data.",
  },
  {
    question: "What can I use to create a demo?",
    answer:
      "You can record a browser workflow with the GuideAI extension, upload a screen recording, start from screenshots, or create a mobile demo from phone screens.",
  },
  {
    question: "What can one recording become?",
    answer:
      "One captured workflow can become an interactive demo, narrated video, searchable documentation, an SOP, or a reusable company workflow.",
  },
  {
    question: "Where can I share Guide Pro demos?",
    answer:
      "Publish a share link, embed the demo on a website, add it to a help center, let Guide AI recommend it in chat, or send it to the browser extension.",
  },
  {
    question: "Can I see whether a demo is working?",
    answer:
      "Yes. Guide Pro analytics show views, unique viewers, completions, CTA clicks, lead submissions, geography, and per-demo performance.",
  },
];

function OutputVisual({
  item,
  featured = false,
}: {
  item: VisualCardData;
  featured?: boolean;
}) {
  return (
    <article className="group">
      <div
        className={`relative overflow-hidden rounded-[2rem] bg-[#e8e9ff] ${
          featured ? "aspect-[1.15/1]" : "aspect-[1.55/1]"
        }`}
      >
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes={featured ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 34vw, 100vw"}
          className="object-contain p-5 transition duration-500 group-hover:scale-[1.03] sm:p-8"
        />
      </div>
      <div className="pt-5 sm:pt-6">
        <p className="font-mono text-[0.65rem] font-semibold tracking-[0.2em] text-purple-600">
          {item.label}
        </p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          {item.title}
        </h3>
        {item.description && (
          <p className="mt-2 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {item.description}
          </p>
        )}
      </div>
    </article>
  );
}

function VisualCard({ item, compact = false }: { item: VisualCardData; compact?: boolean }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-950/10">
      <div className={compact ? "relative aspect-[4/3] overflow-hidden bg-slate-100" : "relative aspect-[5/3] overflow-hidden bg-slate-100"}>
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes={compact ? "(min-width: 1024px) 28vw, 50vw" : "(min-width: 1024px) 25vw, 50vw"}
          className="object-cover object-top transition duration-500 hover:scale-[1.03]"
        />
      </div>
      <div className={compact ? "p-4 sm:p-5" : "p-5 sm:p-6"}>
        <p className="font-mono text-[0.65rem] font-semibold tracking-[0.2em] text-purple-600">
          {item.label}
        </p>
        <h3 className="mt-2 text-lg font-semibold text-slate-900 sm:text-xl">
          {item.title}
        </h3>
        {item.description && (
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {item.description}
          </p>
        )}
      </div>
    </article>
  );
}

export default function GuideProPage() {
  return (
    <main className="min-h-screen bg-canvas">
      <Header />

      <section className="relative overflow-hidden bg-ink pb-20 pt-36 sm:pt-44">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(56rem 28rem at 12% 96%, rgba(176,74,66,0.28), transparent 62%), radial-gradient(52rem 26rem at 88% 88%, rgba(150,60,80,0.22), transparent 62%)",
          }}
        />
        <HeroStreaks />
        <Container className="relative z-10">
          <div data-reveal className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#f0c9a0]">
              Guide Pro
            </span>
            <h1 data-mask-reveal className="font-display mt-8 text-balance text-title text-white">
              Record once. Turn every workflow into a demo people can use.
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-pretty text-lead text-slate-300">
              Turn a screen recording, screenshots, or a mobile flow into an
              interactive demo, narrated video, and searchable guide — without
              giving visitors access to your live product.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href={DASHBOARD_URL}
                target="_blank"
                className="inline-flex items-center justify-center bg-[#e8a56d] px-9 py-4 text-sm font-semibold uppercase tracking-[0.08em] text-[#2b1420] transition duration-300 hover:bg-[#efb684]"
              >
                Create a demo
              </Link>
              <Link
                href="#demo"
                className="inline-flex items-center justify-center border border-white/25 px-9 py-4 text-sm font-semibold uppercase tracking-[0.08em] text-white transition duration-300 hover:border-white/50 hover:bg-white/5"
              >
                See it in action
              </Link>
            </div>
          </div>

          <div id="demo" data-reveal data-reveal-delay="0.15" className="mt-16 px-4">
            <p className="mb-5 text-center font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
              Explore a real Guide Pro demo
            </p>
            <div className="mx-auto max-w-6xl rounded-2xl border border-white/10 bg-white/5 p-2 shadow-2xl shadow-black/50">
              <DemoGuideProEmbed />
            </div>
          </div>
        </Container>
      </section>

      <Section className="bg-canvas-deep">
        <Container>
          <SectionHeading
            eyebrow="One workflow. Many ways to learn."
            title="The knowledge you capture. In every format you need."
            description="Create once, then reuse the same workflow as an interactive demo, video, guide, help-center article or in-app hint."
            align="center"
          />
          <div className="mt-16 grid gap-x-10 gap-y-12 lg:grid-cols-[1.35fr_0.85fr] lg:gap-x-12 lg:gap-y-14">
            <div className="lg:row-span-2">
              <OutputVisual item={outputs[1]} featured />
            </div>
            <OutputVisual item={outputs[2]} />
            <OutputVisual item={outputs[0]} />
          </div>
        </Container>
      </Section>

      <Section className="bg-canvas">
        <Container>
          <SectionHeading
            eyebrow="How it works"
            title="From a rough recording to a finished resource"
            description="Capture the work once. Shape it. Put it to work."
            align="center"
          />
          <div data-stagger className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
            {process.map((item) => <VisualCard key={item.title} item={item} />)}
          </div>
        </Container>
      </Section>

      <Section className="border-y border-slate-200/70 bg-canvas-deep">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionHeading
              eyebrow="Ready wherever the work happens"
              title="Share the experience, not just a file."
              description="Publish a demo where your users already learn, evaluate, and make decisions."
            />
            <div data-stagger className="grid gap-5 sm:grid-cols-3">
              {distribution.map((item) => <VisualCard key={item.title} item={item} compact />)}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-canvas">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
            <div data-reveal className="lg:sticky lg:top-28">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-purple-600">
                Product updates, training, or demos for clients
              </p>
              <h2 data-mask-reveal className="font-display mt-5 max-w-xl text-balance text-section font-semibold text-slate-900">
                One workflow. Every audience.
              </h2>
              <p className="mt-5 max-w-md text-pretty text-lead text-slate-600">
                Give each team the version of the story they need — without rebuilding the work every time.
              </p>
              <Link
                href={DASHBOARD_URL}
                target="_blank"
                className="mt-8 inline-flex items-center justify-center rounded-xl bg-purple-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-purple-700"
              >
                Create a demo
              </Link>
            </div>
            <div data-stagger className="grid gap-5 sm:grid-cols-2">
              {useCases.map((item) => <VisualCard key={item.title} item={item} compact />)}
            </div>
          </div>
        </Container>
      </Section>

      <ProductStrip active="guide-pro" />
      <FaqSection items={faqItems} title="Guide Pro, answered" />
      <CtaBanner
        title="Turn your next workflow into something people can use"
        description="Start with one recording. Publish a demo, guide, or video from the same work."
      />
      <Footer />
    </main>
  );
}
