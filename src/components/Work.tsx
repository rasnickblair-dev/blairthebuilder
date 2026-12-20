import { work, workIntro } from "../content"
import Section from "./Section"

export default function Work() {
  return (
    <Section id="work" index="03" title="What I do" dek={workIntro}>
      <ol className="border-t border-line">
        {work.map((item) => (
          <li
            key={item.index}
            className="grid gap-3 border-b border-line py-7 md:grid-cols-12 md:items-baseline md:gap-8"
          >
            <p className="font-mono text-[11px] tracking-[0.16em] text-brass md:col-span-2">
              {item.index}
            </p>
            <h3 className="text-lg tracking-[-0.02em] text-ink md:col-span-4">{item.title}</h3>
            <p className="text-[15px] leading-relaxed text-muted md:col-span-6">{item.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
