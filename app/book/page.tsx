import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/components/sections/navbar/default";
import Footer from "@/components/sections/footer/default";
import BookingCalendar from "./booking-calendar";

export const metadata: Metadata = {
  title: "Book a Call",
  description:
    "Book a 30-minute call about a website that generates leads for your local service business. $2,000 for the build.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen w-full bg-background text-foreground flex flex-col">
          <Navbar />
          <div className="flex-1 w-full max-w-container mx-auto px-4 pt-6 pb-24 sm:pt-10">
            <div className="text-center mb-6">
              <h1 className="text-3xl sm:text-4xl font-semibold mb-4">
                Book a Call
              </h1>
              <p className="text-muted-foreground text-lg">
                Pick a time and we&apos;ll talk about your business and the jobs you want more of.
              </p>
            </div>
            <div className="rounded-2xl max-w-[90%] mx-auto">
              <div
                className="flex items-center justify-center"
                style={{ minHeight: "700px" }}
              >
                <div className="flex flex-col items-center gap-4 animate-pulse">
                  <div className="size-10 border-3 border-brand border-t-transparent rounded-full animate-spin" />
                  <p className="text-sm text-muted-foreground">
                    Loading calendar...
                  </p>
                </div>
              </div>
            </div>
          </div>
          <Footer />
        </main>
      }
    >
      <BookingCalendar />
    </Suspense>
  );
}
