import { voiceInput } from "@/content/home";

const barHeights = [
  0.35, 0.6, 0.85, 0.5, 0.95, 0.7, 0.4, 0.8, 0.55, 0.9, 0.45, 0.75, 0.6, 0.35,
  0.85, 0.65, 0.95, 0.5, 0.7, 0.4, 0.8, 0.6, 0.9, 0.45, 0.65, 0.35, 0.55, 0.75,
];

export default function VoiceInputSection() {
  return (
    <section className="system-dark-grid relative overflow-hidden border-b border-white/10 py-20 text-[#f6f1e5] md:py-28">
      <div className="reveal relative z-10 mx-auto grid max-w-6xl gap-12 px-6 md:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <span className="system-kicker text-[#c6a35c]">{voiceInput.eyebrow}</span>
          <h2 className="mt-5 max-w-xl font-display text-3xl font-semibold leading-tight tracking-normal md:text-4xl">
            {voiceInput.headline}
          </h2>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#f6f1e5]/68">
            {voiceInput.body}
          </p>
          <p className="mt-7 w-fit rounded-[8px] border border-[#c6a35c]/35 bg-[#c6a35c]/[0.08] px-4 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#c6a35c]">
            {voiceInput.availability}
          </p>
        </div>

        <div className="rounded-[8px] border border-white/12 bg-white/[0.045] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.22)] md:p-8">
          <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f6f1e5]/44">
            <span>{voiceInput.sample.duration}</span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#c6a35c]" />
              rec
            </span>
          </div>

          <div
            aria-hidden="true"
            className="mt-5 flex h-12 items-center gap-[3px] overflow-hidden"
          >
            {barHeights.map((height, index) => (
              <span
                key={index}
                className="voice-bar w-1 flex-1 rounded-full bg-[#c6a35c]/70"
                style={{
                  height: `${Math.round(height * 40) + 6}px`,
                  animationDelay: `${index * 0.08}s`,
                }}
              />
            ))}
          </div>

          <p className="mt-5 border-l-2 border-[#c6a35c]/50 pl-4 text-sm italic leading-relaxed text-[#f6f1e5]/72">
            „{voiceInput.sample.transcript}"
          </p>

          <div className="mt-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f6f1e5]/44">
            <span>input</span>
            <span className="h-px flex-1 bg-white/12" />
            <span>system output</span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-[8px] border border-white/10 bg-white/10 sm:grid-cols-4">
            {voiceInput.sample.outputs.map((output, index) => (
              <div
                key={output.label}
                className="voice-output-chip bg-[#050506]/72 px-3 py-3 text-center"
                style={{ animationDelay: `${index * 0.7}s` }}
              >
                <span className="block text-xs font-semibold text-[#f6f1e5]/85">
                  {output.label}
                </span>
                <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.16em] text-[#c6a35c]">
                  {output.state}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
