export default function Nav() {
  const links = [
    { label: 'About', href: '#about' },
    { label: 'Partnerships', href: '#partnerships' },
    { label: 'Work', href: '#work' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      style={{ backgroundColor: 'rgba(10,22,40,0.85)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="font-semibold text-white tracking-tight text-sm">
          Blair<span style={{ color: '#0066FF' }}>.</span>
        </span>
        <ul className="hidden md:flex gap-8">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="text-sm text-white/60 hover:text-white transition-colors duration-200"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 hover:opacity-90"
          style={{ backgroundColor: '#0066FF', color: '#fff' }}
        >
          Get in Touch
        </a>
      </div>
    </nav>
  );
}
