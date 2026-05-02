import type { Metadata } from "next";
import { Cinzel_Decorative, Lato } from "next/font/google";

import { AffiliateDisclosure } from "@/components/AffiliateDisclosure";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

import "./globals.css";

const cinzel = Cinzel_Decorative({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-cinzel",
});

const lato = Lato({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-lato",
});

export const metadata: Metadata = {
  title: {
    default: "Lawton Tested",
    template: "%s | Lawton Tested",
  },
  metadataBase: new URL("https://lawton-tested.vercel.app"),
  description:
    "Local problem-solving guides and Lawton-area small business spotlights for dust, heat, bugs, storms, pet issues, and everyday fixes.",
  openGraph: {
    title: "Lawton Tested",
    description:
      "Local problem-solving guides and Lawton-area small business spotlights for dust, heat, bugs, storms, pet issues, and everyday fixes.",
    url: "https://lawton-tested.vercel.app",
    siteName: "Lawton Tested",
    images: [
      {
        url: "/lawton-tested-og.png",
        width: 1200,
        height: 630,
        alt: "Lawton Tested",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lawton Tested",
    description:
      "Local problem-solving guides and Lawton-area small business spotlights for dust, heat, bugs, storms, pet issues, and everyday fixes.",
    images: ["/lawton-tested-og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${lato.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="192x192"
          href="/android-chrome-192x192.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="512x512"
          href="/android-chrome-512x512.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <div className="mx-auto w-full max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
          <AffiliateDisclosure />
        </div>
        <main className="flex flex-1 flex-col">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
