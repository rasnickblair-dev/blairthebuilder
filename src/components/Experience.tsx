import { roles } from "../content"
import Section from "./Section"

export default function Experience() {
  return (
    <Section id="experience" index="03" title="Experience" dek="All at Samsara.">
      <ol className="border-t border-line">
        {roles.map((role) => (
          <li
            key={role.title}
            className="grid gap-3 border-b border-line py-8 md:grid-cols-12 md:gap-8"
          >
            <div className="md:col-span-4">
              {role.current ? (
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass">Now</p>
              ) : null}
              <p className={`font-mono text-sm text-muted ${role.current ? "mt-2" : ""}`}>
                <time>{role.dates}</time>
              </p>
              {role.place ? <p className="mt-1 text-sm text-faint">{role.place}</p> : null}
            </div>
            <div className="md:col-span-8">
              <h3 className="text-xl tracking-[-0.02em] text-ink">{role.title}</h3>
              <p className="mt-1 text-sm text-muted">Samsara</p>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink">{role.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
