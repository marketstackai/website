import { Item, ItemIcon, ItemTitle, ItemDescription } from "../../ui/item";
import { Section } from "../../ui/section";

interface ItemProps {
  title: string;
  description: string;
}

interface ItemsProps {
  title?: string;
  description?: string;
  items?: ItemProps[] | false;
}

export default function Items({
  title = "Every page is built to get you the call",
  description = "The pages are also structured so Google and AI assistants can read what you do and where you do it.",
  items = [
    {
      title: "What you do, and where",
      description:
        "The first line names your service and your area, so visitors know they are in the right place.",
    },
    {
      title: "A number they can tap",
      description:
        "Your phone number sits at the top of the page, one tap away on a phone.",
    },
    {
      title: "A short form",
      description:
        "Name, number and what they need. Quick enough to fill in on a phone.",
    },
    {
      title: "Service pages",
      description:
        "Each one answers what people want to know before they call you.",
    },
    {
      title: "Location pages",
      description:
        "Pages for the towns you work in, not only the one you are based in.",
    },
  ],
}: ItemsProps) {
  return (
    <Section id="included" className="scroll-mt-16 px-4 py-8 sm:py-16 md:py-20">
      <div className="max-w-container mx-auto flex flex-col items-center gap-6 sm:gap-20">
        <div className="flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-4xl text-3xl leading-tight font-semibold text-balance sm:text-5xl sm:leading-tight">
            {title}
          </h2>
          <p className="text-muted-foreground max-w-2xl text-lg text-balance">
            {description}
          </p>
        </div>
        {items !== false && items.length > 0 && (
          <div className="grid w-full auto-rows-fr grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-5 sm:gap-4">
            {items.map((item, index) => (
              <Item key={index}>
                <ItemTitle className="flex items-center gap-2">
                  <ItemIcon className="border-brand/60 bg-brand/20 size-5 shrink-0 justify-center rounded-full border text-[11px]">
                    {index + 1}
                  </ItemIcon>
                  {item.title}
                </ItemTitle>
                <ItemDescription>{item.description}</ItemDescription>
              </Item>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
