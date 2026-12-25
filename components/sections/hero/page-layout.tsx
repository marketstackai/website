import { Phone } from "lucide-react";
import { ReactNode } from "react";

function Marker({ children }: { children: ReactNode }) {
  return (
    <span className="border-brand/60 bg-brand/20 inline-flex size-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold">
      {children}
    </span>
  );
}

function Field({ label }: { label: string }) {
  return (
    <div className="border-border dark:border-border/15 text-foreground/70 rounded-md border px-3 py-2 text-xs">
      {label}
    </div>
  );
}

/** Example page layout. The numbers match the list in the Items section below. */
export default function PageLayout() {
  return (
    <div aria-hidden="true" className="w-full text-left">
      <div className="border-border dark:border-border/15 flex items-center gap-3 border-b px-4 py-3">
        <div className="flex gap-1.5">
          <span className="bg-foreground/15 size-2.5 rounded-full" />
          <span className="bg-foreground/15 size-2.5 rounded-full" />
          <span className="bg-foreground/15 size-2.5 rounded-full" />
        </div>
        <div className="bg-foreground/5 text-foreground/70 w-full max-w-[320px] truncate rounded-md px-3 py-1 text-xs">
          yourbusiness.com/your-town
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-10 sm:py-5">
        <span className="text-sm font-semibold">Your Business</span>
        <span className="flex items-center gap-2">
          <Marker>2</Marker>
          <span className="border-brand/50 flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium">
            <Phone className="text-brand size-3.5" />
            Call now
          </span>
        </span>
      </div>

      <div className="grid gap-6 px-4 pb-6 sm:px-10 sm:pb-10 md:grid-cols-[1.4fr_1fr] md:gap-12">
        <div className="flex flex-col gap-4 md:pt-6">
          <Marker>1</Marker>
          <p className="text-2xl leading-tight font-semibold text-balance sm:text-5xl sm:leading-tight">
            Your service in your town
          </p>
          <div className="flex flex-col gap-2">
            <span className="bg-foreground/15 h-2.5 w-full max-w-[420px] rounded-full" />
            <span className="bg-foreground/15 h-2.5 w-2/3 max-w-[300px] rounded-full" />
          </div>
        </div>
        <div className="glass-3 flex flex-col gap-3 rounded-xl p-4 sm:p-6">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Marker>3</Marker>
            Get a quote
          </div>
          <Field label="Name" />
          <Field label="Phone" />
          <Field label="What do you need done?" />
          <div className="bg-foreground text-background rounded-md px-3 py-2 text-center text-xs font-medium">
            Send
          </div>
        </div>
      </div>

      <div className="border-border dark:border-border/15 grid gap-6 border-t px-4 py-6 sm:px-10 sm:py-8 md:grid-cols-[1.4fr_1fr] md:gap-12">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Marker>4</Marker>
            Services
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {["Service one", "Service two", "Service three"].map((name) => (
              <div
                key={name}
                className="border-border dark:border-border/15 text-foreground/70 rounded-md border px-2 py-4 text-xs sm:px-3 sm:py-6"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Marker>5</Marker>
            Areas we serve
          </div>
          <div className="flex flex-wrap gap-2">
            {["Your town", "Next town", "The county"].map((name) => (
              <span
                key={name}
                className="border-border dark:border-border/15 text-foreground/70 rounded-full border px-3 py-1 text-xs"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
