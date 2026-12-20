import { useEffect, useState } from "react"
import { nav, profile } from "../content"

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
        scrolled || open ? "border-line bg-canvas/95" : "border-transparent bg-canvas/75"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[68rem] items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#top" className="text-[15px] font-medium tracking-[-0.02em] text-ink" onClick={close}>
          {profile.name}
        </a>

        <nav className="hidden items-center gap-5 whitespace-nowrap md:flex xl:gap-7" aria-label="Page">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={`mailto:${profile.email}`}
          className="hidden text-sm text-ink transition-colors hover:text-brass md:inline"
        >
          Email
        </a>

        <button
          type="button"
          className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted md:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

    </header>
    {open ? (
      <nav
        id="site-menu"
        className="fixed inset-0 z-30 overflow-y-auto bg-canvas px-5 pt-24 pb-10 md:hidden"
        aria-label="Page"
      >
        <ul className="flex flex-col border-t border-line">
          {nav.map((item) => (
            <li key={item.href} className="border-b border-line">
              <a href={item.href} className="block py-4 text-2xl tracking-[-0.02em] text-ink" onClick={close}>
                {item.label}
              </a>
            </li>
          ))}
          <li className="border-b border-line">
            <a href={`mailto:${profile.email}`} className="block py-4 text-lg text-brass" onClick={close}>
              {profile.email}
            </a>
          </li>
        </ul>
      </nav>
    ) : null}
    </>
  )
}
