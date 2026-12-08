"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "cn";
import { AvatarDropdown } from "./avater";
import { authClient } from "@/lib/auth-client";

const links = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "Add Destination", href: "/add-destination" },
  { label: "My Bookings", href: "/my-bookings" },
];

export function SiteNavbar() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const { data: session, error } = authClient.useSession();
  const user = session?.user;

  return (
    <header className="relative z-20 w-full bg-white">
      <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Open menu"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="left" className="w-64">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-2">
                {links.map((link) => (
                  <SheetClose
                    key={link.label}
                    render={
                      <Link
                        href={link.href}
                        className={cn(
                          "rounded-md px-3 py-2 text-sm transition-colors",
                          isActive(link.href)
                            ? "bg-brand/10 text-brand"
                            : "text-neutral-700 hover:bg-neutral-100",
                        )}
                      />
                    }
                  >
                    {link.label}
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-1 border-t p-2">
                <SheetClose
                  render={
                    <Link
                      href="/profile"
                      className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                    />
                  }
                >
                  <User className="size-4" />
                  Profile
                </SheetClose>
                {!user && (
                  <>
                    <SheetClose
                      render={
                        <Link
                          href="/login"
                          className="rounded-md px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                        />
                      }
                    >
                      Login
                    </SheetClose>
                    <SheetClose
                      render={
                        <Link
                          href="/sign-up"
                          className="rounded-md px-3 py-2 text-sm font-semibold text-neutral-900 hover:bg-neutral-100"
                        />
                      }
                    >
                      Sign Up
                    </SheetClose>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>

          <nav className="hidden items-center gap-2 lg:flex">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm transition-colors",
                  isActive(link.href)
                    ? "bg-brand/10 text-brand"
                    : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <Link href="/" className="justify-self-center">
          <Image
            src="/Wanderlast.png"
            alt="Wanderlast"
            width={162}
            height={24}
            priority
            className="h-6 w-auto"
          />
        </Link>

        <div className="flex items-center justify-end gap-1 sm:gap-2">
          {user ? (
            <>
              <div className="flex items-center gap-1 sm:gap-2 lg:hidden">
                <AvatarDropdown user={user} />
              </div>
              <div className="hidden items-center gap-1 sm:gap-2 lg:flex">
                <h2> {user.name} </h2>
                <AvatarDropdown user={user} />
              </div>
            </>
          ) : (
            <>
              <Link
                href="/profile"
                aria-label="Profile"
                className="flex items-center text-neutral-700 transition-colors hover:text-brand lg:hidden"
              >
                <User className="size-5" />
              </Link>
              <div className="hidden items-center gap-1 sm:gap-2 lg:flex">
                <Link
                  href="/profile"
                  className="flex items-center gap-1.5 rounded-md px-3 py-2 text-sm text-neutral-700 transition-colors hover:text-brand"
                >
                  <User className="size-4" />
                  Profile
                </Link>
                <Link
                  href="/login"
                  className="rounded-md px-3 py-2 text-sm text-neutral-700 transition-colors hover:text-brand"
                >
                  Login
                </Link>
                <Link
                  href="/sign-up"
                  className="rounded-md px-3 py-2 text-sm font-semibold text-neutral-900 transition-colors hover:text-brand"
                >
                  Sign Up
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
