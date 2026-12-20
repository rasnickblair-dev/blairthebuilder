import { facts, profile } from "../content"

export default function Hero() {
  return (
    <section id="top" className="pb-6 pt-10 md:pb-8 md:pt-16">
      <div className="rise mx-auto w-full max-w-[68rem] px-5 sm:px-8">
        <div className="grid items-start lg:grid-cols-[minmax(0,1fr)_minmax(260px,400px)] lg:items-end lg:gap-x-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brass lg:col-start-1">
            {profile.company}
            <span className="text-faint"> · </span>
            {profile.location}
          </p>
          <h1 className="mt-5 text-[2.75rem] leading-[0.95] font-medium tracking-[-0.045em] text-ink sm:text-6xl lg:col-start-1 lg:text-[4.5rem]">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-xl text-balance font-serif text-[1.65rem] leading-[1.2] tracking-[-0.02em] text-ink italic sm:text-[2rem] lg:col-start-1 lg:mt-8 lg:text-[2.35rem]">
            {profile.positioning}
          </p>
          <p className="mt-5 max-w-md text-base leading-snug text-muted sm:text-lg lg:col-start-1">
            {profile.title}
          </p>
          <figure className="my-8 w-full max-w-[240px] sm:max-w-[300px] lg:col-start-2 lg:row-span-6 lg:row-start-1 lg:my-0 lg:max-w-none lg:justify-self-end">
            <div className="border border-line bg-panel p-2 sm:p-3">
              <img
                src="/blair-rasnick.jpg"
                alt="Blair Rasnick"
                width={1024}
                height={1024}
                fetchPriority="high"
                decoding="async"
                className="aspect-square w-full object-cover object-center"
              />
            </div>
          </figure>
          <p className="max-w-xl text-base leading-relaxed text-muted sm:text-[17px] lg:col-start-1 lg:mt-6">
            I have been at Samsara for nine years. My work now is getting connected equipment onto the truck with the people who build it.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm lg:col-start-1">
            <a
              href={`mailto:${profile.email}`}
              className="text-ink underline decoration-transparent underline-offset-4 transition-colors hover:text-brass hover:decoration-brass"
            >
              {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="me noreferrer noopener"
              className="text-ink underline decoration-transparent underline-offset-4 transition-colors hover:text-brass hover:decoration-brass"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <dl className="mt-14 grid border-y border-line sm:mt-16 sm:grid-cols-3">
          {facts.map((fact, index) => (
            <div
              key={fact.value}
              className={`py-6 sm:px-6 sm:py-7 ${
                index > 0 ? "border-t border-line sm:border-t-0 sm:border-l" : "sm:pl-0"
              } ${index === facts.length - 1 ? "sm:pr-0" : ""}`}
            >
              <dt className="text-2xl tracking-[-0.03em] text-ink">{fact.value}</dt>
              <dd className="mt-2 text-sm text-muted">{fact.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
