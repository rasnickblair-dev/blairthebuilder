import { chapters, profile } from "../content"
import Section from "./Section"

export default function Experience() {
  return (
    <Section id="experience" index="04" title="Experience" dek="Nine years at Samsara. Three chapters.">
      <ol className="border-t border-line">
        {chapters.map((chapter) => (
          <li
            key={chapter.title}
            className="grid gap-3 border-b border-line py-6 md:grid-cols-12 md:gap-8 md:py-7"
          >
            <div className="md:col-span-3">
              {chapter.current ? (
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass">Now</p>
              ) : null}
              <p className={`font-mono text-sm text-muted ${chapter.current ? "mt-2" : ""}`}>
                {chapter.years}
              </p>
            </div>
            <div className="md:col-span-9">
              <h3 className="text-xl tracking-[-0.02em] text-ink">{chapter.title}</h3>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">{chapter.summary}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-sm text-muted">
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer noopener"
          className="underline decoration-line underline-offset-4 transition-colors hover:text-brass hover:decoration-brass"
        >
          Role-by-role timeline on LinkedIn
        </a>
      </p>
    </Section>
  )
}
