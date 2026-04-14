export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: '#0a1628' }}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,102,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,102,255,0.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(0,102,255,0.12) 0%, transparent 70%)',
        }}
      />

      {/* Connected-vehicle abstract motif: node dots */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke="#0066FF" strokeWidth="1" fill="none">
          <line x1="100" y1="150" x2="300" y2="300" />
          <line x1="300" y1="300" x2="550" y2="200" />
          <line x1="550" y1="200" x2="750" y2="350" />
          <line x1="750" y1="350" x2="1000" y2="250" />
          <line x1="1000" y1="250" x2="1150" y2="400" />
          <line x1="300" y1="300" x2="450" y2="500" />
          <line x1="450" y1="500" x2="700" y2="550" />
          <line x1="700" y1="550" x2="950" y2="480" />
          <line x1="950" y1="480" x2="1000" y2="250" />
        </g>
        <g fill="#0066FF">
          <circle cx="100" cy="150" r="3" />
          <circle cx="300" cy="300" r="4" />
          <circle cx="550" cy="200" r="3" />
          <circle cx="750" cy="350" r="5" />
          <circle cx="1000" cy="250" r="3" />
          <circle cx="1150" cy="400" r="3" />
          <circle cx="450" cy="500" r="4" />
          <circle cx="700" cy="550" r="3" />
          <circle cx="950" cy="480" r="4" />
        </g>
      </svg>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div
          className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full mb-8"
          style={{ backgroundColor: 'rgba(0,102,255,0.15)', color: '#3385ff', border: '1px solid rgba(0,102,255,0.3)' }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: '#0066FF' }}
          />
          Open to strategic partnership conversations
        </div>

        <h1
          className="text-5xl md:text-7xl font-bold tracking-tight mb-4"
          style={{ color: '#ffffff', letterSpacing: '-0.03em' }}
        >
          Blair Rasnick
        </h1>

        <p
          className="text-lg md:text-xl font-medium mb-6"
          style={{ color: '#3385ff' }}
        >
          Senior OEM Partnerships Manager · Samsara
        </p>

        <p
          className="text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed"
          style={{ color: 'rgba(255,255,255,0.6)' }}
        >
          Connecting OEMs to the future of fleet intelligence —
          <span style={{ color: 'rgba(255,255,255,0.9)' }}> embedded telematics, PDI programs, and safety at scale.</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <a
            href="#partnerships"
            className="px-8 py-3.5 rounded-full font-semibold text-sm transition-all duration-200 hover:opacity-90 hover:scale-105"
            style={{ backgroundColor: '#0066FF', color: '#fff' }}
          >
            View Partnerships
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 rounded-full font-semibold text-sm transition-all duration-200"
            style={{
              backgroundColor: 'transparent',
              color: '#ffffff',
              border: '1px solid rgba(255,255,255,0.2)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.5)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.2)';
            }}
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>Scroll</span>
        <div
          className="w-px h-8"
          style={{ background: 'linear-gradient(to bottom, rgba(0,102,255,0.6), transparent)' }}
        />
      </div>
    </section>
  );
}
