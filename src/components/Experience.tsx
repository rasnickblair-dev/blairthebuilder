interface Role {
  title: string;
  company: string;
  period: string;
  current: boolean;
  highlights: string[];
}

const roles: Role[] = [
  {
    title: 'Senior OEM Partnerships Manager',
    company: 'Samsara',
    period: '2023 – Present',
    current: true,
    highlights: [
      'Lead OEM partnership strategy across Light Duty, Heavy/Medium Duty, OPEQ, and Reefer/Trailer segments',
      'Architect PDI-enabled telematics programs that embed Samsara connectivity at point of manufacture',
      'Drive executive-level relationships with OEM partners to align on multi-year integration roadmaps',
      'Closed landmark partnerships including Samsara × Hyundai Translead trailer telematics program',
    ],
  },
  {
    title: 'Partnerships Manager',
    company: 'Samsara',
    period: '2022 – 2023',
    current: false,
    highlights: [
      'Built foundational OEM partnership frameworks and commercial models for connected vehicle programs',
      'Developed cross-functional GTM playbooks for OEM channel expansion',
      'Collaborated with product and engineering teams to define integration specifications',
      "Established partner enablement processes supporting Samsara's OEM growth strategy",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-28 px-6"
      style={{ backgroundColor: '#0d1b30' }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-14 text-center">
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: '#0066FF' }}
          >
            Experience
          </p>
          <h2
            className="text-4xl font-bold tracking-tight"
            style={{ color: '#ffffff' }}
          >
            Career Timeline
          </h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-[18px] top-3 bottom-3 w-px hidden sm:block"
            style={{ background: 'linear-gradient(to bottom, #0066FF, rgba(0,102,255,0.1))' }}
          />

          <div className="space-y-12">
            {roles.map((role, i) => (
              <div key={role.title} className="sm:pl-14 relative">
                {/* Dot */}
                <div
                  className="hidden sm:flex absolute left-0 top-1 w-9 h-9 rounded-full items-center justify-center"
                  style={{
                    backgroundColor: role.current ? '#0066FF' : 'rgba(0,102,255,0.15)',
                    border: role.current ? 'none' : '1px solid rgba(0,102,255,0.3)',
                  }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: role.current ? '#fff' : '#0066FF' }}
                  />
                </div>

                <div
                  className="rounded-2xl p-8"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.04)',
                    border: role.current
                      ? '1px solid rgba(0,102,255,0.3)'
                      : '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                    <div>
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="text-lg font-bold" style={{ color: '#ffffff' }}>
                          {role.title}
                        </h3>
                        {role.current && (
                          <span
                            className="text-xs font-medium px-2.5 py-0.5 rounded-full"
                            style={{ backgroundColor: 'rgba(0,102,255,0.15)', color: '#3385ff' }}
                          >
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.45)' }}>
                        {role.company}
                      </p>
                    </div>
                    <span
                      className="text-sm font-mono"
                      style={{ color: 'rgba(255,255,255,0.35)' }}
                    >
                      {role.period}
                    </span>
                  </div>

                  <ul className="space-y-2.5">
                    {role.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex gap-3 text-sm leading-relaxed"
                        style={{ color: 'rgba(255,255,255,0.6)' }}
                      >
                        <span
                          className="mt-2 w-1 h-1 rounded-full flex-shrink-0"
                          style={{ backgroundColor: '#0066FF' }}
                        />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Connector gap between items */}
                {i < roles.length - 1 && <div className="h-0" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
