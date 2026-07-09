"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { nav, site } from "@/content/home";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b text-[#f6f1e5] backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? "border-white/14 bg-[#050506]/94 shadow-[0_18px_50px_rgba(0,0,0,0.3)]"
          : "border-white/10 bg-[#050506]/78"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <Link href="/" className="font-display text-lg font-semibold tracking-tight text-[#f6f1e5]">
          {site.name}
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-[#f6f1e5]/62 md:flex">
          {nav.links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-[#f6f1e5]">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link
            href={nav.login.href}
            className="text-sm font-medium text-[#f6f1e5]/62 transition-colors hover:text-[#f6f1e5]"
          >
            {nav.login.label}
          </Link>
          <Link
            href={nav.cta.href}
            className="rounded-full bg-[#f6f1e5] px-6 py-2.5 text-sm font-semibold text-[#050506] shadow-[0_12px_34px_rgba(246,241,229,0.12)] transition-[background-color,transform] duration-200 hover:bg-white active:scale-[0.97]"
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
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] md:hidden hover:bg-white/[0.08]"
        >
          <span className="sr-only">მენიუ</span>
          <div className="flex flex-col gap-1.5">
            <span
              className={`h-0.5 w-4 bg-[#f6f1e5] transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span className={`h-0.5 w-4 bg-[#f6f1e5] transition-opacity ${open ? "opacity-0" : ""}`} />
            <span
              className={`h-0.5 w-4 bg-[#f6f1e5] transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="flex flex-col gap-1 border-t border-white/10 bg-[#050506] px-6 py-4 md:hidden"
        >
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-2.5 text-sm text-[#f6f1e5]/68 hover:bg-white/[0.06] hover:text-[#f6f1e5]"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-2 flex flex-col gap-3 border-t border-white/10 pt-4">
            <Link
              href={nav.login.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-2.5 text-sm font-medium text-[#f6f1e5]/68 hover:bg-white/[0.06] hover:text-[#f6f1e5]"
            >
              {nav.login.label}
            </Link>
            <Link
              href={nav.cta.href}
              onClick={() => setOpen(false)}
              className="rounded-full bg-[#f6f1e5] px-5 py-3 text-center text-sm font-semibold text-[#050506] shadow-[0_12px_34px_rgba(246,241,229,0.12)]"
            >
              {nav.cta.label}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
