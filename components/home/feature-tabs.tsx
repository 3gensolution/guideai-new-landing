import Image from "next/image";
import {
  Container,
  Section,
  SectionHeading,
} from "@/components/marketing/primitives";

const formats = [
  {
    image: "/workflow-video.svg",
    alt: "A polished workflow video with a play button over a software walkthrough",
    title: "Workflow videos",
    description: "Turn a recorded workflow into a clear video people can watch anywhere.",
  },
  {
    image: "/workflow-document.svg",
    alt: "A step-by-step workflow document with numbered instructions",
    title: "Step-by-step documents",
    description: "Give people the exact steps, written clearly and ready to reuse.",
  },
  {
    image: "/help-center-preview.svg",
    alt: "A searchable 3Guide Help Center with organized customer articles",
    title: "Help Center",
    description: "Bring videos, documents and interactive demos together in one place.",
  },
];

export function FeatureTabs() {
  return (
    <Section id="platform" className="bg-canvas-deep">
      <Container className="px-6">
        <SectionHeading
          eyebrow="ONE WORKFLOW. MANY WAYS TO LEARN."
          title="The knowledge you capture. In every format you need."
          description="Create once, then reuse the same workflow as an interactive demo, video, guide, help-center article or in-app hint."
          align="center"
        />

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[1.35fr_0.9fr] lg:gap-8">
          <FormatFigure format={formats[0]} />
          <div className="grid gap-12">
            <FormatFigure format={formats[1]} compact />
            <FormatFigure format={formats[2]} compact />
          </div>
        </div>
      </Container>
    </Section>
  );
}

function FormatFigure({
  format,
  compact = false,
}: {
  format: (typeof formats)[number];
  compact?: boolean;
}) {
  return (
    <figure>
      <div className="overflow-hidden rounded-[1.75rem] border border-purple-100/80 bg-white shadow-2xl shadow-purple-900/10">
        <Image
          src={format.image}
          alt={format.alt}
          width={1400}
          height={compact ? 620 : 820}
          className="h-auto w-full"
        />
      </div>
      <figcaption className={compact ? "mt-5 px-3" : "mt-6 px-3"}>
        <h3 className="font-display text-2xl font-semibold text-slate-900">
          {format.title}
        </h3>
        <p className="mt-2 max-w-xl text-base leading-relaxed text-slate-600">
          {format.description}
        </p>
      </figcaption>
    </figure>
  );
}
