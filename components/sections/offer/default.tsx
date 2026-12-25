import { Section } from "../../ui/section";
import { PricingColumn } from "../../ui/pricing-column";
import { siteConfig } from "@/config/site";

export default function Offer() {
  return (
    <Section id="price" className="scroll-mt-16">
      <div className="mx-auto grid max-w-[960px] items-center gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div className="flex flex-col gap-6">
          <h2 className="text-3xl leading-tight font-semibold text-balance sm:text-5xl sm:leading-tight">
            One website, one price
          </h2>
          <p className="text-muted-foreground text-lg">
            The price covers the website, start to launch. How many pages you
            need depends on your services and the areas you cover, and we agree
            that before any work starts.
          </p>
          <div className="border-border dark:border-border/15 flex flex-col gap-2 border-t pt-6">
            <h3 className="font-semibold">What it doesn&apos;t cover</h3>
            <p className="text-muted-foreground">
              Hosting and ongoing care are separate, and we go over them on the
              call. Custom software is by referral only, scoped and priced on
              its own.
            </p>
          </div>
        </div>
        <PricingColumn
          variant="glow-brand"
          name="Lead generation website"
          description="For owner-led local service businesses."
          price="2,000"
          priceSubtext={
            <>
              <span className="text-sm font-medium">one-time price</span>
              <span className="text-muted-foreground text-sm">for the build</span>
            </>
          }
          priceNote="A 30-minute call. No payment to book."
          cta={{
            variant: "default",
            label: "Book a Call",
            href: siteConfig.bookUrl,
            interest: "website",
          }}
          features={[
            "Design, build and launch",
            "Service and location pages",
            "Tap-to-call and a short form",
            "Readable by Google and AI search",
          ]}
        />
      </div>
    </Section>
  );
}
