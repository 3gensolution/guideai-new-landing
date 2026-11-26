import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HomeHero } from "@/components/home/hero";
import { FeatureTabs } from "@/components/home/feature-tabs";
import { AdoptionLoop } from "@/components/home/adoption-loop";
import { ProblemSection, WhoItsFor } from "@/components/home/sections";
import { FaqSection } from "@/components/marketing/faq";
import { CtaBanner } from "@/components/marketing/cta-banner";
import { LogoWall } from "@/components/marketing/logo-wall";

const faqItems = [
  {
    question: "What does 3Guide do for my business?",
    answer:
      "It turns the way your software works into interactive demos, training videos, reusable guides, documentation and in-app help for customers and employees.",
  },
  {
    question: "Do we need developers?",
    answer:
      "Only to add one line to your website. After that, your team builds everything without code. For tools you didn't build, like Salesforce, there's a browser extension instead.",
  },
  {
    question: "Do we have to use all four products?",
    answer:
      "No. Start with the format or problem you have today—demos, training, in-app guidance, knowledge or analytics—and add the others when you are ready.",
  },
  {
    question: "How is 3Guide different from other tools?",
    answer:
      "3Guide connects the learning experience: capture a workflow once, reuse it as a demo or document, guide people inside the product, and see where they still need help.",
  },
];

const SAME_AS = [
  "https://www.linkedin.com/company/3guideai",
  "https://x.com/GuideAIhq",
];

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.3guideai.com/#organization",
  name: "3Guide",
  alternateName: ["3GuideAI", "3guideai", "GuideAI", "Guide AI"],
  url: "https://www.3guideai.com",
  logo: "https://www.3guideai.com/logo.jpeg",
  email: "info@3guideai.com",
  sameAs: SAME_AS,
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.3guideai.com/#website",
  name: "3Guide",
  alternateName: ["3GuideAI", "GuideAI"],
  url: "https://www.3guideai.com",
  publisher: { "@id": "https://www.3guideai.com/#organization" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "3Guide",
  alternateName: ["3GuideAI", "3guideai", "GuideAI", "Guide AI"],
  applicationCategory: "BusinessApplication",
  description:
    "Software learning platform for interactive demos, workforce training, reusable documentation, in-app guidance and product analytics.",
  url: "https://www.3guideai.com",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    // description: "Free tier available with up to 1,000 monthly active users",
  },
  provider: { "@id": "https://www.3guideai.com/#organization" },
  sameAs: SAME_AS,
  featureList: [
    "Interactive product demos and workflow recording",
    "Training videos, reusable guides and documentation",
    "Knowledge bases and help centers for software workflows",
    "In-app guides, help hints and announcements",
    "AI assistant for contextual help and task completion",
    "Product analytics, session replay and friction insights",
    "Browser-based capture for software your team already uses",
  ],
}; 

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen bg-canvas">
        <Header />
        <HomeHero />
        <ProblemSection />
        <LogoWall />
        <FeatureTabs />
        <AdoptionLoop />
        <WhoItsFor />
        <FaqSection items={faqItems} />
        <CtaBanner
          title="Make software easier to learn, for everyone who uses it."
          description="Create reusable training, guides and demos for the people who use your software."
        />
        <Footer />
      </main>
    </>
  );
}
