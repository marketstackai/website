import { Button } from "../../ui/button";
import {
  Navbar as NavbarComponent,
  NavbarLeft,
  NavbarRight,
} from "../../ui/navbar";
import { ThemeToggle } from "../../ui/theme-toggle";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "../../ui/sheet";
import { Menu, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { BookingLink } from "../../ui/booking-link";
import { ReactNode } from "react";

import MarketStack from "../../logos/marketstack";
import Navigation from "../../ui/navigation";

import { peaceSans } from "@/lib/fonts";

interface NavbarLink {
  text: string;
  href: string;
}

interface NavbarProps {
  logo?: ReactNode;
  name?: string;
  homeUrl?: string;
  links?: NavbarLink[];
  showNavigation?: boolean;
  customNavigation?: ReactNode;
}

function isInternalHref(href: string) {
  return href.startsWith("/");
}

const NAV_LINKS: NavbarLink[] = [
  { text: "What you get", href: "/#included" },
  { text: "How it works", href: "/#how-it-works" },
  { text: "Price", href: "/#price" },
  { text: "Questions", href: "/#faq" },
];

export default function Navbar({
  logo = <MarketStack />,
  name = "MARKET STACK",
  homeUrl = "/",
  links = NAV_LINKS,
  showNavigation = true,
  customNavigation,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 -mb-4 px-4 pb-4">
      <div className="fade-bottom bg-background/15 absolute left-0 h-24 w-full backdrop-blur-lg"></div>
      <div className="max-w-container relative mx-auto">
        <NavbarComponent aria-label="Header">
          <NavbarLeft>
            {isInternalHref(homeUrl) ? (
              <Link
                href={homeUrl}
                className={`${peaceSans.className} text-primary flex items-center gap-2 whitespace-nowrap lg:text-lg`}
              >
                {logo}
                {name}
              </Link>
            ) : (
              <a
                href={homeUrl}
                className={`${peaceSans.className} text-primary flex items-center gap-2 whitespace-nowrap lg:text-lg`}
              >
                {logo}
                {name}
              </a>
            )}
            <div className="ml-4 hidden lg:block">
              <Navigation
                menuItems={links.map((link) => ({
                  title: link.text,
                  href: link.href,
                  isLink: true,
                }))}
              />
            </div>
            {showNavigation && customNavigation}
          </NavbarLeft>
          <NavbarRight>
            <ThemeToggle type={"icon"} />
            <Button className="hidden text-sm md:inline-flex" asChild>
              <BookingLink interest="website">Book a Call</BookingLink>
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 lg:hidden"
                >
                  <Menu className="size-5" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[85vw] sm:max-w-md overflow-y-auto" aria-describedby={undefined}>
                <SheetHeader>
                  <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                  <SheetDescription className="sr-only">Site navigation links</SheetDescription>
                </SheetHeader>
                <nav aria-label="Menu" className="flex flex-col gap-6 mt-6 pb-8">
                  <div className="flex flex-col gap-1">
                    {links.map((link) => (
                      <SheetClose key={link.href} asChild>
                        <Link
                          href={link.href}
                          className="hover:bg-accent rounded-lg px-3 py-3 text-base font-medium transition-colors"
                        >
                          {link.text}
                        </Link>
                      </SheetClose>
                    ))}
                  </div>

                  <div className="bg-border dark:bg-border/15 h-px" />

                  <SheetClose asChild>
                    <Button size="lg" asChild className="w-full">
                      <BookingLink interest="website">
                        Book a Call
                        <ArrowUpRight className="ml-2 size-4" />
                      </BookingLink>
                    </Button>
                  </SheetClose>
                </nav>
              </SheetContent>
            </Sheet>
          </NavbarRight>
        </NavbarComponent>
      </div>
    </header>
  );
}
