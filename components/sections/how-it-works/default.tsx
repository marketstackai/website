"use client";

import { Section } from "../../ui/section";
import { Card, CardHeader, CardTitle, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { ArrowUpRight, MessageCircle, PhoneIncoming, Wrench } from "lucide-react";
import { BookingLink } from "../../ui/booking-link";
import type { CSSProperties, PointerEvent } from "react";

const glowStyle: CSSProperties = {
  backgroundImage:
    "radial-gradient(250px circle at calc(var(--mx, -9999) * 1px) calc(var(--my, -9999) * 1px), color-mix(in oklch, var(--color-brand) 12%, transparent), transparent 60%)",
};

function onGlowMove(e: PointerEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", (e.clientX - rect.left).toFixed(2));
  e.currentTarget.style.setProperty("--my", (e.clientY - rect.top).toFixed(2));
}

function onGlowLeave(e: PointerEvent<HTMLDivElement>) {
  e.currentTarget.style.setProperty("--mx", "-9999");
  e.currentTarget.style.setProperty("--my", "-9999");
}

export default function HowItWorks() {
  return (
    <Section id="how-it-works" className="relative scroll-mt-16 py-20">
      <div className="max-w-container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-semibold sm:text-5xl mb-6">How it works</h2>
          <p className="text-muted-foreground text-lg text-balance max-w-2xl mx-auto">
            You know your trade. You shouldn&apos;t have to learn websites too.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card
            className="relative overflow-hidden"
            style={glowStyle}
            onPointerMove={onGlowMove}
            onPointerLeave={onGlowLeave}
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-xl flex items-center gap-2">
                <MessageCircle className="size-5 text-brand" />
                1. We talk
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Tell us what you do, where you work and which jobs you want more of. The call takes 30 minutes.
              </p>
            </CardContent>
          </Card>

          <Card
            className="relative overflow-hidden"
            style={glowStyle}
            onPointerMove={onGlowMove}
            onPointerLeave={onGlowLeave}
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-xl flex items-center gap-2">
                <Wrench className="size-5 text-brand" />
                2. We build
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                We design and build the site around those jobs and those towns. You never touch the software.
              </p>
            </CardContent>
          </Card>

          <Card
            className="relative overflow-hidden"
            style={glowStyle}
            onPointerMove={onGlowMove}
            onPointerLeave={onGlowLeave}
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-xl flex items-center gap-2">
                <PhoneIncoming className="size-5 text-brand" />
                3. People contact you
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                The site goes live. Calls and form fills can be counted, so you can see whether it is doing its job.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-center">
          <Button size="lg" asChild className="group">
            <BookingLink interest="website">
              Book a Call
              <ArrowUpRight className="ml-2 size-4" />
            </BookingLink>
          </Button>
        </div>
      </div>

    </Section>
  );
}
