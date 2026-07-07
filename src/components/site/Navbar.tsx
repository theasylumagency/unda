"use client";

import { useState } from "react";
import Link from "next/link";
import { nav, site } from "@/content/home";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-surface-border bg-paper/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <Link href="/" className="font-display text-lg font-semibold tracking-tight text-ink">
          {site.name}
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-muted md:flex">
          {nav.links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link
            href={nav.login.href}
            className="text-sm font-medium text-muted transition-colors hover:text-ink"
          >
            {nav.login.label}
          </Link>
          <Link
            href={nav.cta.href}
            className="rounded-full bg-gradient-glow px-6 py-2.5 text-sm font-medium text-white shadow-md transition-all hover:scale-105 hover:shadow-[0_4px_15px_rgba(99,102,241,0.2)]"
          >
            {nav.cta.label}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="მენიუს გახსნა"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-surface-border bg-surface md:hidden hover:bg-black/5"
        >
          <span className="sr-only">მენიუ</span>
          <div className="flex flex-col gap-1.5">
            <span
              className={`h-0.5 w-4 bg-ink transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span className={`h-0.5 w-4 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
            <span
              className={`h-0.5 w-4 bg-ink transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="flex flex-col gap-1 border-t border-surface-border bg-paper px-6 py-4 md:hidden"
        >
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-2.5 text-sm text-muted hover:bg-surface hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-2 flex flex-col gap-3 border-t border-surface-border pt-4">
            <Link
              href={nav.login.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-2.5 text-sm font-medium text-muted hover:bg-surface hover:text-ink"
            >
              {nav.login.label}
            </Link>
            <Link
              href={nav.cta.href}
              onClick={() => setOpen(false)}
              className="rounded-full bg-gradient-glow px-5 py-3 text-center text-sm font-medium text-white shadow-md"
            >
              {nav.cta.label}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
