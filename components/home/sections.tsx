import {
  Building2,
  GraduationCap,
  MousePointerClick,
  Presentation,
  Users,
  Workflow,
} from "lucide-react";
import { DemoBookingLink } from "@/components/calendly-booking";
import {
  Container,
  Section,
  SectionHeading,
} from "@/components/marketing/primitives";

/* ------------------------------------------------------------------ */
/* Outcomes                                                            */
/* ------------------------------------------------------------------ */

const outcomes = [
  {
    icon: Workflow,
          title: "Software rollouts",
  },
  {
    icon: GraduationCap,
          title: "Workforce training",
  },
  {
    icon: Users,
          title: "Customer onboarding",
  },
  {
    icon: Presentation,
          title: "Product demonstrations",
  },
  {
    icon: MousePointerClick,
          title: "Process standardisation",
  },
];

export function ProblemSection() {
  return (
    <Section className="bg-canvas-deep">
      <Container>
        <SectionHeading
          eyebrow="WHAT YOU CAN DO WITH 3GUIDE"
          title="Make every software rollout easier to learn."
          align="center"
        />
        <div
          data-stagger
          className="mx-auto mt-14 flex max-w-6xl snap-x gap-4 overflow-x-auto pb-2 lg:justify-center lg:overflow-visible"
        >
          {outcomes.map((outcome) => (
            <div
              key={outcome.title}
              className="flex min-w-44 flex-1 snap-start flex-col items-center rounded-2xl border border-slate-200/80 bg-white px-5 py-6 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-900/5"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-700 ring-1 ring-purple-100">
                <outcome.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                {outcome.title}
              </h3>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Teams and customers                                                 */
/* ------------------------------------------------------------------ */

export function WhoItsFor() {
  return (
    <Section className="bg-canvas-deep">
      <Container>
        <SectionHeading
          eyebrow="For teams and customers"
          title="Teach the people you work with, wherever they are."
          description="3Guide gives internal teams and customers a repeatable way to teach software without starting from scratch every time."
          align="center"
        />
        <div
          data-stagger
          className="mx-auto mt-14 grid max-w-5xl gap-6 lg:grid-cols-2"
        >
          <div className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-900/5">
            <div className="flex items-start gap-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-700 ring-1 ring-purple-100">
                <Building2 className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-xl font-semibold text-slate-900">
                  3Guide for teams
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Help employees get more from the software they use. Create
                  reusable training materials, standardise recurring processes
                  and make software knowledge easier to access.
                </p>
              </div>
            </div>
            <DemoBookingLink />
          </div>

          <div className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-900/5">
            <div className="flex items-start gap-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-700 ring-1 ring-purple-100">
                <Users className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-xl font-semibold text-slate-900">
                  3Guide for customers
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Help customers understand your product, complete setup and
                  build confidence without another live call for every
                  question.
                </p>
              </div>
            </div>
            <DemoBookingLink />
          </div>
        </div>
      </Container>
    </Section>
  );
}
