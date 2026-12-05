import type { ReactNode } from "react"
import { useReveal } from "../useReveal"

type SectionProps = {
  id: string
  index: string
  title: string
  dek?: string
  children: ReactNode
}

export default function Section({ id, index, title, dek, children }: SectionProps) {
  const ref = useReveal<HTMLDivElement>()

  return (
    <section id={id} className="scroll-mt-20 border-t border-line">
      <div
        ref={ref}
        className="reveal mx-auto w-full max-w-[68rem] px-5 py-20 sm:px-8 md:py-28"
      >
        <div className="mb-12 max-w-2xl md:mb-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brass">{index}</p>
          <h2 className="mt-3 text-[2rem] leading-[1.15] tracking-[-0.03em] text-ink md:text-4xl">
            {title}
          </h2>
          {dek ? <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{dek}</p> : null}
        </div>
        {children}
      </div>
    </section>
  )
}
