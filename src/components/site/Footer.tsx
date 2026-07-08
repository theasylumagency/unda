import Link from "next/link";
import { footer, site } from "@/content/home";

export default function Footer() {
  return (
    <footer className="system-dark-grid relative overflow-hidden border-t border-white/10 py-16 text-[#f6f1e5] md:py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 md:px-10 md:flex-row md:justify-between relative z-10">
        <div className="max-w-xs">
          <span className="font-display text-xl font-semibold">{site.name}</span>
          <p className="mt-4 text-sm leading-relaxed text-[#f6f1e5]/58">{footer.description}</p>
        </div>

        <div className="grid grid-cols-2 gap-x-12 gap-y-10 sm:grid-cols-4">
          {footer.columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#c6a35c]">
                {col.title}
              </span>
              <div className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm text-[#f6f1e5]/58 transition-colors hover:text-[#f6f1e5]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-6xl flex-col gap-4 border-t border-white/10 pt-8 px-6 md:px-10 text-xs text-[#f6f1e5]/44 sm:flex-row sm:items-center sm:justify-between relative z-10">
        <span>
          © {new Date().getFullYear()} {site.name} — ყველა უფლება დაცულია.
        </span>
        <span className="cursor-pointer transition-colors hover:text-[#f6f1e5]/70">{footer.contact}</span>
      </div>
    </footer>
  );
}
