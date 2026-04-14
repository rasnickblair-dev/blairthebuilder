const stats = [
  { value: '4+', label: 'OEM Segments' },
  { value: '2', label: 'Years at Samsara' },
  { value: 'PDI', label: 'Programs Built' },
  { value: 'Global', label: 'Partner Reach' },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-28 px-6"
      style={{ backgroundColor: '#0a1628' }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <p
              className="text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: '#0066FF' }}
            >
              About
            </p>
            <h2
              className="text-4xl font-bold tracking-tight mb-6 leading-tight"
              style={{ color: '#ffffff' }}
            >
              Partnership-led. <br />
              <span style={{ color: 'rgba(255,255,255,0.45)' }}>Technically fluent.</span>
            </h2>
            <div className="space-y-4" style={{ color: 'rgba(255,255,255,0.65)' }}>
              <p className="text-base leading-relaxed">
                I build and scale OEM partnerships at Samsara, focused on embedding connected
                vehicle intelligence directly at the point of manufacture. From PDI-enabled
                telematics to safety integrations across light duty, heavy/medium duty, OPEQ,
                and reefer/trailer segments — I work at the intersection of product, commercial,
                and engineering.
              </p>
              <p className="text-base leading-relaxed">
                My approach bridges technical depth with executive relationship management,
                enabling OEM partners to deliver fleet-ready vehicles with Samsara capabilities
                built in from day one. I'm comfortable in the room with both engineers defining
                integration specs and executives setting multi-year roadmaps.
              </p>
              <p className="text-base leading-relaxed">
                I believe the future of fleet safety and operations is built at the OEM level —
                and I'm here to help make that happen.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl p-6 flex flex-col gap-1"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span
                  className="text-4xl font-bold tracking-tight"
                  style={{ color: '#0066FF' }}
                >
                  {s.value}
                </span>
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
