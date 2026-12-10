
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Users } from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Services⌄", href: "/services" },
  { label: "Cooperatives", href: "/cooperatives" },
  { label: "Workers", href: "/workers" },
  { label: "About", href: "/#about" },
];

export default function Navbar() {
  const pathname = usePathname();

  function isActive(href) {
    if (href === "/") return pathname === "/";
    if (href === "/#about") return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card">
      <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between gap-5 px-5">
        {/* Brand */}
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
            <Users className="size-8" strokeWidth={2.5} />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-secondary-foreground">
              SAHYOG
            </h1>
            <p className="text-[10px] font-semibold tracking-wide text-secondary-foreground">
              COOPERATIVE GIG SERVICES PLATFORM
            </p>
          </div>
        </Link>

        {/* Navigation links */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`py-3 text-sm font-semibold transition hover:text-primary ${
                  active
                    ? "border-b-[3px] border-primary font-bold text-primary"
                    : "border-b-[3px] border-transparent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Authentication links */}
        <div className="hidden items-center gap-3 sm:flex">
          <Link
            href="/login"
            aria-current={pathname === "/login" ? "page" : undefined}
            className="flex items-center gap-2 rounded-xl border border-secondary-foreground px-5 py-2.5 text-sm font-semibold text-secondary-foreground transition hover:bg-accent"
          >
            <Users className="size-4" />
            Login
          </Link>

          <Link
            href="/register"
            aria-current={pathname === "/register" ? "page" : undefined}
            className="flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            <ArrowUpRight className="size-4" />
            Register
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="rounded-lg p-2 hover:bg-accent lg:hidden"
          aria-label="Open menu"
          type="button"
        >
          <Menu className="size-6" />
        </button>
      </div>
    </header>
  );
}
