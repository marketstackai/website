import { Section } from "../../ui/section";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "../../ui/accordion";

interface FAQItemProps {
  question: string;
  answer: string;
  value?: string;
}

interface FAQProps {
  title?: string;
  items?: FAQItemProps[] | false;
}

export const faqItems: FAQItemProps[] = [
  {
    question: "What does it cost?",
    answer:
      "$2,000 for the website, start to launch. Hosting and ongoing care are separate, and we go over them on the call before you commit to anything.",
  },
  {
    question: "Who is this for?",
    answer:
      "Owner-led local service businesses that have no website, or have one that has never produced a lead.",
  },
  {
    question: "What counts as a lead?",
    answer:
      "A phone call or a form fill from someone who wants what you sell. Both can be counted, so you can tell whether the site is working.",
  },
  {
    question: "Do you guarantee a number of leads?",
    answer:
      "No. That depends on your market, your prices and how many people are looking. What we control is the site: whether people can tell what you do, trust it and reach you.",
  },
  {
    question: "I already have a website. Do I need a new one?",
    answer:
      "Maybe not. If yours already brings in calls, keep it. If it never has, that is the site we replace. We can look at it together on the call.",
  },
  {
    question: "I'm not technical. What do I have to do?",
    answer:
      "Tell us about your business: what you do, where you work and who you want to hear from. We handle the technical side.",
  },
  {
    question: "Will people find it on Google and in AI search?",
    answer:
      "Each page is structured so search engines and AI assistants can read what you do and where you do it. Nobody can honestly promise you a ranking, so we don't.",
  },
  {
    question: "Do you build custom software or automation?",
    answer:
      "Only by referral. That work is scoped and priced on its own, and it is never part of the website price.",
  },
];

export default function FAQ({
  title = "Questions owners ask",
  items = faqItems,
}: FAQProps) {
  return (
    <Section id="faq" className="scroll-mt-16">
      <div className="max-w-container mx-auto flex flex-col items-center gap-8">
        <h2 className="text-center text-3xl font-semibold sm:text-5xl">
          {title}
        </h2>
        {items !== false && items.length > 0 && (
          <Accordion type="single" collapsible className="w-full max-w-[800px]">
            {items.map((item, index) => (
              <AccordionItem
                key={index}
                value={item.value || `item-${index + 1}`}
              >
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent
                  forceMount
                  className="text-muted-foreground max-w-[640px] text-base"
                >
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </div>
    </Section>
  );
}
