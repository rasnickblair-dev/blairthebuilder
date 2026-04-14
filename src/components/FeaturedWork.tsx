import { ArrowUpRight } from 'lucide-react';

export default function FeaturedWork() {
  return (
    <section
      id="work"
      className="py-28 px-6"
      style={{ backgroundColor: '#0a1628' }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="mb-14 text-center">
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: '#0066FF' }}
          >
            Featured Work
          </p>
          <h2
            className="text-4xl font-bold tracking-tight"
            style={{ color: '#ffffff' }}
          >
            Partnership Spotlight
          </h2>
        </div>

        {/* Feature card */}
        <div
          className="rounded-3xl overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(0,102,255,0.12) 0%, rgba(10,22,40,1) 60%)',
            border: '1px solid rgba(0,102,255,0.25)',
          }}
        >
          <div className="grid md:grid-cols-2 gap-0">
            {/* Left: visual */}
            <div
              className="relative min-h-[280px] flex items-center justify-center overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(0,102,255,0.18) 0%, rgba(13,27,48,0.95) 100%)',
              }}
            >
              {/* Abstract connected nodes */}
              <svg
                viewBox="0 0 400 300"
                className="absolute inset-0 w-full h-full opacity-20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g stroke="#0066FF" strokeWidth="1.5" fill="none">
                  <line x1="80" y1="80" x2="200" y2="150" />
                  <line x1="200" y1="150" x2="320" y2="100" />
                  <line x1="200" y1="150" x2="220" y2="230" />
                  <line x1="320" y1="100" x2="350" y2="200" />
                  <line x1="220" y1="230" x2="350" y2="200" />
                  <line x1="80" y1="80" x2="50" y2="200" />
                  <line x1="50" y1="200" x2="220" y2="230" />
                </g>
                <g fill="#0066FF">
                  <circle cx="80" cy="80" r="5" />
                  <circle cx="200" cy="150" r="8" />
                  <circle cx="320" cy="100" r="5" />
                  <circle cx="220" cy="230" r="5" />
                  <circle cx="350" cy="200" r="4" />
                  <circle cx="50" cy="200" r="4" />
                </g>
              </svg>
              {/* Partnership logos placeholder */}
              <div className="relative z-10 flex flex-col items-center gap-3">
                <div className="flex items-center gap-5">
                  <div
                    className="px-5 py-2.5 rounded-xl font-bold text-sm tracking-wide"
                    style={{ backgroundColor: 'rgba(0,102,255,0.2)', color: '#3385ff', border: '1px solid rgba(0,102,255,0.4)' }}
                  >
                    SAMSARA
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.3)' }} className="text-xl font-light">×</div>
                  <div
                    className="px-5 py-2.5 rounded-xl font-bold text-sm tracking-wide"
                    style={{ backgroundColor: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.8)', border: '1px solid rgba(255,255,255,0.12)' }}
                  >
                    HYUNDAI TRANSLEAD
                  </div>
                </div>
                <span
                  className="text-xs font-medium px-3 py-1 rounded-full"
                  style={{ backgroundColor: 'rgba(0,102,255,0.15)', color: '#3385ff' }}
                >
                  Partnership Announcement
                </span>
              </div>
            </div>

            {/* Right: content */}
            <div className="p-10 flex flex-col justify-center gap-5">
              <div>
                <span
                  className="text-xs font-semibold tracking-widest uppercase"
                  style={{ color: '#0066FF' }}
                >
                  Case Study
                </span>
                <h3
                  className="mt-2 text-2xl font-bold leading-tight"
                  style={{ color: '#ffffff' }}
                >
                  Samsara × Hyundai Translead
                </h3>
                <p
                  className="text-sm font-medium mt-1"
                  style={{ color: 'rgba(255,255,255,0.45)' }}
                >
                  Reefer & Trailer · OEM-Embedded Telematics
                </p>
              </div>

              <p
                className="text-sm leading-relaxed"
                style={{ color: 'rgba(255,255,255,0.6)' }}
              >
                A landmark partnership embedding Samsara's connected vehicle platform directly
                into Hyundai Translead's trailer manufacturing process — delivering real-time
                cargo visibility, temperature monitoring, and fleet intelligence built in at
                the point of origin.
              </p>

              <div className="flex flex-wrap gap-2">
                {['Trailer Telematics', 'Cargo Visibility', 'PDI Integration', 'Fleet Safety'].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full"
                    style={{
                      backgroundColor: 'rgba(0,102,255,0.1)',
                      color: '#3385ff',
                      border: '1px solid rgba(0,102,255,0.2)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href="https://www.samsara.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium transition-all duration-200 mt-2 w-fit"
                style={{ color: '#0066FF' }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = '#3385ff';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = '#0066FF';
                }}
              >
                View announcement <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
