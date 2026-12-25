import type { Metadata } from "next";
import Navbar from "../components/sections/navbar/default";
import Hero from "../components/sections/hero/default";
import Items from "../components/sections/items/default";
import HowItWorks from "../components/sections/how-it-works/default";
import Offer from "../components/sections/offer/default";
import FAQ, { faqItems } from "../components/sections/faq/default";
import CTA from "../components/sections/cta/default";
import Footer from "../components/sections/footer/default";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/favicons/android-chrome-192x192.png`,
      sameAs: [siteConfig.links.companyLinkedin],
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      name: siteConfig.name,
      url: siteConfig.url,
      publisher: { "@id": `${siteConfig.url}/#organization` },
    },
    {
      "@type": "Service",
      "@id": `${siteConfig.url}/#service`,
      name: "Lead generation website",
      serviceType: "Website design and development",
      description: siteConfig.description,
      provider: { "@id": `${siteConfig.url}/#organization` },
      offers: {
        "@type": "Offer",
        price: "2000",
        priceCurrency: "USD",
        url: `${siteConfig.url}/#price`,
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteConfig.url}/#faq`,
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <Hero />
      <Items />
      <HowItWorks />
      <Offer />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
