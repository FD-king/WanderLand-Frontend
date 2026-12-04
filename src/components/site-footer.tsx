import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "My Bookings", href: "/bookings" },
  { label: "My Profile", href: "/profile" },
]

const supportLinks = [
  { label: "Help Center", href: "/help" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
]

const socials = [
  {
    label: "X",
    href: "https://x.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
]

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: { label: string; href: string }[]
}) {
  return (
    <div>
      <h3 className="text-[13px] font-medium tracking-wider text-neutral-400 uppercase">
        {title}
      </h3>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm text-neutral-300 transition-colors hover:text-white sm:text-[15px]"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-[#0C0B0B] text-white">
      <div className="mx-auto w-full max-w-[1440px] px-4 pt-16 sm:px-8 sm:pt-20 lg:px-20 lg:pt-[118px]">
        <Link href="/" className="inline-block">
          <Image
            src="/Wanderlast-1.png"
            alt="Wanderlast"
            width={162}
            height={24}
            className="h-auto w-[220px] sm:w-[340px] lg:w-[545px]"
          />
        </Link>
        <p className="mt-3 text-sm text-neutral-400 sm:text-base lg:text-lg">
          Your gateway to extraordinary travel experiences around the world.
        </p>

        <div className="mt-12 grid gap-10 sm:mt-14 sm:grid-cols-2 lg:mt-[74px] lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <h3 className="text-[13px] font-medium tracking-wider text-neutral-400 uppercase">
              Newsletter
            </h3>
            <p className="mt-2 text-xs text-neutral-400 sm:text-[13px]">
              Subscribe for exclusive travel deals and inspiration.
            </p>
            <div className="relative mt-4 w-full max-w-[320px]">
              <Input
                type="email"
                aria-label="Email address"
                placeholder="Enter email"
                className="h-[50px] rounded-none border-0 bg-[#373737] pr-12 pl-4 text-sm text-white placeholder:text-neutral-400 focus-visible:ring-0"
              />
              <Button
                type="button"
                aria-label="Subscribe"
                className="absolute inset-y-0 right-0 h-full w-12 rounded-none bg-transparent text-white hover:bg-white/10"
              >
                <ArrowUpRight className="size-5" />
              </Button>
            </div>
          </div>

          <FooterColumn title="Quick Links" links={quickLinks} />
          <FooterColumn title="Support" links={supportLinks} />

          <div>
            <h3 className="text-[13px] font-medium tracking-wider text-neutral-400 uppercase">
              Contact Us
            </h3>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href="tel:+17869011622"
                  className="text-sm text-neutral-300 transition-colors hover:text-white sm:text-[15px]"
                >
                  786 901 1622
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@wanderland.com"
                  className="text-sm text-neutral-300 transition-colors hover:text-white sm:text-[15px]"
                >
                  info@wanderland.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between lg:mt-[76px]">
          <p className="text-xs text-neutral-400 sm:text-sm">
            © 2026 Wanderlust. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="text-white transition-colors hover:text-brand [&_svg]:size-[18px]"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
