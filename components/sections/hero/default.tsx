import { Button } from "../../ui/button";
import { ArrowUpRight } from "lucide-react";
import { Section } from "../../ui/section";
import { Mockup, MockupFrame } from "../../ui/mockup";
import Glow from "../../ui/glow";
import { ReactNode } from "react";
import { BookingLink } from "../../ui/booking-link";
import PageLayout from "./page-layout";

interface HeroProps {
  title?: string;
  description?: string;
  mockup?: ReactNode | false;
  badge?: ReactNode | false;
}

export default function Hero({
  title = "We build websites that generate leads",
  description = "For local service businesses with no website, or one that has never brought in a job. One build, $2,000, and we handle the technical side.",
  mockup = <PageLayout />,
  badge = false,
}: HeroProps) {
  return (
    <Section className="overflow-hidden pb-8 sm:pb-12">
      <div className="max-w-container mx-auto flex flex-col gap-12 sm:gap-24">
        <div className="flex flex-col items-center gap-6 text-center sm:gap-12">
          {badge !== false && badge}
          <h1 className="animate-appear from-foreground to-foreground dark:to-muted-foreground relative z-10 inline-block bg-linear-to-r bg-clip-text text-4xl leading-tight font-semibold text-balance text-transparent drop-shadow-2xl sm:text-6xl sm:leading-tight md:text-8xl md:leading-tight">
            {title}
          </h1>
          <p className="text-md animate-appear text-muted-foreground relative z-10 max-w-[740px] font-medium text-balance opacity-0 delay-100 sm:text-xl">
            {description}
          </p>
          <div className="animate-appear relative z-10 flex justify-center opacity-0 delay-300">
            <Button size="lg" asChild>
              <BookingLink interest="website">
                Book a Call
                <ArrowUpRight className="ml-2 size-4" />
              </BookingLink>
            </Button>
          </div>
          {mockup !== false && (
            <div className="relative w-full pt-12">
              <MockupFrame
                className="animate-appear opacity-0 delay-700"
                size="small"
              >
                <Mockup
                  type="responsive"
                  className="bg-background/90 w-full rounded-xl border-0"
                >
                  {mockup}
                </Mockup>
              </MockupFrame>
              <p className="text-muted-foreground animate-appear relative z-10 mt-4 text-sm opacity-0 delay-700">
                Example layout, not a client site.
              </p>
              <Glow
                variant="top"
                className="animate-appear-zoom opacity-0 delay-1000"
              />
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
