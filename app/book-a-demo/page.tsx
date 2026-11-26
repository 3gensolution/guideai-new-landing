import type { Metadata } from "next";
import { CalendlyEmbed, CALENDLY_URL } from "@/components/calendly-booking";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Container, SectionHeading } from "@/components/marketing/primitives";

export const metadata: Metadata = {
  title: "Book a Personalized Demo | 3Guide",
  description:
    "Book a personalized 3Guide demo and see how your team can turn software workflows into reusable learning experiences.",
};

export default function BookADemoPage() {
  return (
    <main className="min-h-screen bg-canvas">
      <Header />

      <section className="bg-canvas-deep px-6 pb-24 pt-36 sm:pt-44">
        <Container>
          <SectionHeading
            eyebrow="Personalized demo"
            title="See how 3Guide can work for your team."
            description="Choose a time that works for you. We’ll walk through your software workflow and show you how to turn it into demos, videos, documents and customer help."
            align="center"
          />

          <div className="mx-auto mt-14 max-w-6xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-purple-900/10">
            <CalendlyEmbed />
          </div>

          <p className="mt-5 text-center text-sm text-slate-500">
            Prefer to use Calendly directly?{" "}
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-purple-700 underline-offset-2 hover:underline"
            >
              Open the booking page in a new tab
            </a>
          </p>
        </Container>
      </section>

      <Footer />
    </main>
  );
}
