import type { Metadata } from "next";
import { Josefin_Sans } from "next/font/google";
import "./globals.css";

import { SiteFooter } from "@/components/site-footer";
import { SiteNavbar } from "@/components/site-navbar";
import { Suspense } from "react";

const JosefinSans = Josefin_Sans({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wanderland",
  description:
    "Explore breathtaking destinations and create unforgettable memories with our curated travel experiences.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${JosefinSans.className}  h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Suspense fallback={<div>Loading...</div>}>
          <SiteNavbar />
        </Suspense>
        <main className="grow">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
