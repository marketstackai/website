"use client";

import React from "react";
import { ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingLink } from "@/components/ui/booking-link";

interface CTAFooterProps {
  email: string;
}

export function CTAFooter({ email }: CTAFooterProps) {
  return (
    <div className="pt-24 border-t text-center space-y-6 animate-appear delay-700">
      <Button asChild size="lg" className="w-full sm:w-auto px-12">
        <BookingLink interest="website" source="audit" className="flex items-center gap-2">
          Book a Call
          <ArrowRightIcon className="size-4 ml-1" />
        </BookingLink>
      </Button>

      <p className="text-xs text-muted-foreground">
        Report for {email}.
      </p>
    </div>
  );
}
