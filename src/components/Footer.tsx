import { profile } from "../content"

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-[68rem] flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm text-ink">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">{profile.location}</p>
          <p className="mt-4 font-serif text-lg italic text-ink">Views my own.</p>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  )
}
