import { problem } from "@/content/home";

export default function ProblemSection() {
  return (
    <section className="border-b border-surface-border py-20 md:py-28 relative">
      <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-accent-glow/5 blur-[120px] pointer-events-none" />
      
      <div className="reveal mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] px-6 md:px-10 relative z-10">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-accent">
            {problem.eyebrow}
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-ink md:text-4xl">
            {problem.headline}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{problem.body}</p>
          <p className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-ink">
            {problem.closing}
          </p>
        </div>

        <div className="rounded-3xl glass-panel bg-surface/60 p-8 md:p-10 transition-all hover:bg-white hover:shadow-md hover:shadow-accent/5">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {problem.bulletsIntro}
          </p>
          <ul className="mt-6 flex flex-col gap-4">
            {problem.bullets.map((item) => (
              <li key={item} className="flex items-start gap-4 text-sm text-ink/90 leading-relaxed">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent shadow-sm shadow-accent/30" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
