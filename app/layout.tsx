import type { Metadata } from "next";
import "@/app/globals.css";
import { inter } from "@/lib/fonts";
import { ThemeProvider } from "@/components/contexts/theme-provider";
import { GHLTracker } from "@/components/ghl-tracker";
import { siteConfig } from "../config/site";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.title} | ${siteConfig.name}`,
    template: `%s | ${siteConfig.name}`,
  },
  metadataBase: new URL(siteConfig.url),
  description: siteConfig.description,
  authors: [
    {
      name: "Teddy Benz",
      url: "https://teddybenz.com",
    },
  ],
  creator: "teddybenz",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    creator: "@xteddybenz",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/favicons/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-background antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
        <GHLTracker />
      </body>
    </html>
  );
}
