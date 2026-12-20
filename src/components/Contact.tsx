import { profile } from "../content"
import Section from "./Section"

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" className="mt-1 shrink-0 text-faint transition-colors group-hover:text-brass">
      <path d="M4 9h10M10 5l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

const links = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    label: "LinkedIn",
    value: profile.linkedinLabel,
    href: profile.linkedin,
    external: true,
  },
]

export default function Contact() {
  return (
    <Section id="contact" index="06" title="Contact" dek="Email or LinkedIn. I read both.">
      <div className="max-w-3xl border-b border-line">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            {...(link.external
              ? { target: "_blank", rel: "me noreferrer noopener" }
              : { rel: "me" })}
            className="group flex items-start justify-between gap-6 border-t border-line py-6"
          >
            <span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass">
                {link.label}
              </span>
              <span className="mt-2 block text-xl tracking-[-0.02em] break-all text-ink transition-colors group-hover:text-brass sm:text-2xl">
                {link.value}
              </span>
            </span>
            <Arrow />
          </a>
        ))}
      </div>
    </Section>
  )
}
