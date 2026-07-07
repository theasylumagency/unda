import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "დაწყება — unda.ai",
};

export default function SignupPage() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-paper px-6 py-24">
      <div className="w-full max-w-sm rounded-2xl border border-ink/10 bg-surface p-8 text-center shadow-sm">
        <h1 className="font-display text-2xl font-semibold tracking-tight">დაწყება</h1>
        <p className="mt-3 text-sm text-ink/60">
          რეგისტრაცია და ბრენდის დამატება მალე გაიხსნება. დაგვიტოვეთ ელფოსტა და პირველებს
          შორის შეგატყობინებთ გაშვებისთანავე.
        </p>
        <a
          href="mailto:hello@unda.ai?subject=unda.ai%20-%20ადრეული%20წვდომა"
          className="mt-6 inline-block rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent/90"
        >
          hello@unda.ai
        </a>
        <p className="mt-6">
          <Link href="/" className="text-sm text-ink/50 hover:text-ink">
            ← მთავარ გვერდზე დაბრუნება
          </Link>
        </p>
      </div>
    </section>
  );
}
