import { playbookIntro, principles } from "../content"
import Section from "./Section"

export default function HowIBuild() {
  return (
    <Section id="build" index="01" title="How I build" dek={playbookIntro}>
      <ol className="grid gap-px border border-line bg-line sm:grid-cols-2">
        {principles.map((principle) => (
          <li key={principle.index} className="bg-panel px-6 py-8 sm:px-8 sm:py-10">
            <p className="font-mono text-[11px] tracking-[0.16em] text-brass">{principle.index}</p>
            <h3 className="mt-4 text-balance text-2xl tracking-[-0.03em] text-ink">{principle.title}</h3>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">{principle.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
