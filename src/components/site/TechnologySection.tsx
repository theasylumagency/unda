import { technology } from "@/content/home";

export default function TechnologySection() {
  return (
    <section className="relative overflow-hidden border-b border-surface-border py-20 md:py-24">
      <div className="absolute inset-0 bg-accent/5 backdrop-blur-3xl -z-10" />
      <div className="reveal mx-auto max-w-3xl text-center px-6 md:px-10 z-10">
        <span className="font-mono text-xs uppercase tracking-widest text-accent">
          {technology.eyebrow}
        </span>
        <h2 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight text-ink md:text-3xl">
          {technology.headline}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-muted text-lg">{technology.body}</p>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-muted/60 font-mono tracking-wide">{technology.note}</p>
      </div>
    </section>
  );
}
