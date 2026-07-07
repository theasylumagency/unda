import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "შესვლა — unda.ai",
};

export default function LoginPage() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-paper px-6 py-24">
      <div className="w-full max-w-sm rounded-2xl border border-ink/10 bg-surface p-8 text-center shadow-sm">
        <h1 className="font-display text-2xl font-semibold tracking-tight">შესვლა</h1>
        <p className="mt-3 text-sm text-ink/60">
          სისტემაში შესვლა მალე იქნება ხელმისაწვდომი. ამ ეტაპზე შეგიძლიათ მოითხოვოთ ადრეული
          წვდომა.
        </p>
        <Link
          href="/signup"
          className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
        >
          ადრეული წვდომის მოთხოვნა
        </Link>
        <p className="mt-6">
          <Link href="/" className="text-sm text-ink/50 hover:text-ink">
            ← მთავარ გვერდზე დაბრუნება
          </Link>
        </p>
      </div>
    </section>
  );
}
