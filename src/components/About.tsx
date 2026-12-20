import { about, forGood } from "../content"
import Section from "./Section"

export default function About() {
  return (
    <Section id="about" index="02" title="About">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="max-w-xl space-y-5 text-[17px] leading-relaxed text-ink lg:col-span-7">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <aside className="lg:col-span-5">
          <div className="border border-line bg-panel px-6 py-7 sm:px-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brass">
              Samsara for Good
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-ink">{forGood}</p>
          </div>
        </aside>
      </div>
    </Section>
  )
}
