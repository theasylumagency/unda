import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "კონფიდენციალურობის პოლიტიკა — unda.ai",
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24 md:px-10">
      <Link href="/" className="text-sm text-ink/50 hover:text-ink">
        ← მთავარ გვერდზე დაბრუნება
      </Link>
      <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight">
        კონფიდენციალურობის პოლიტიკა
      </h1>
      <p className="mt-6 text-ink/70">
        ეს გვერდი დროებითია. unda.ai-ის სრული კონფიდენციალურობის პოლიტიკა გამოქვეყნდება
        პროდუქტის ოფიციალურ გაშვებამდე — მათ შორის, რა მონაცემები გროვდება, როგორ
        გამოიყენება ბრენდის ინფორმაცია და როგორ ხდება მისი დაცვა.
      </p>
      <p className="mt-4 text-ink/70">
        კითხვების შემთხვევაში დაგვიკავშირდით: <span className="text-ink">hello@unda.ai</span>
      </p>
    </section>
  );
}
