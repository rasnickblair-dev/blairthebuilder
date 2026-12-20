import { useEffect, useRef, useState, type RefObject } from "react"
import { createPortal } from "react-dom"
import { notes, notesIntro, profile, type FieldNote } from "../content"
import Section from "./Section"

function noteIdFromLocation() {
  const hash = window.location.hash.slice(1)
  if (!hash.startsWith("note-")) return null
  const id = hash.slice(5)
  return notes.some((note) => note.id === id) ? id : null
}

function noteUrl(id: string) {
  return `${window.location.pathname}${window.location.search}#note-${id}`
}

export default function Notes() {
  const [activeId, setActiveId] = useState<string | null>(() => noteIdFromLocation())
  const activeIdRef = useRef(activeId)
  const triggerRef = useRef<HTMLAnchorElement | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const active = notes.find((note) => note.id === activeId) ?? null
  const activeIndex = notes.findIndex((note) => note.id === activeId)

  function closeNote() {
    history.replaceState(null, "", `${window.location.pathname}${window.location.search}#notes`)
    setActiveId(null)
    const notesSection = document.getElementById("notes")
    if (!notesSection) return
    const rect = notesSection.getBoundingClientRect()
    const inView = rect.bottom > 80 && rect.top < window.innerHeight * 0.5
    if (!inView) notesSection.scrollIntoView()
  }

  useEffect(() => {
    if (!noteIdFromLocation() || window.scrollY > 40) return
    document.getElementById("notes")?.scrollIntoView()
  }, [])

  useEffect(() => {
    const sync = () => setActiveId(noteIdFromLocation())
    window.addEventListener("popstate", sync)
    return () => window.removeEventListener("popstate", sync)
  }, [])

  useEffect(() => {
    const previous = activeIdRef.current
    activeIdRef.current = activeId

    if (!activeId) {
      if (previous) triggerRef.current?.focus({ preventScroll: true })
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const frame = window.requestAnimationFrame(() => {
      titleRef.current?.focus({ preventScroll: true })
    })

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        closeNote()
        return
      }
      if (event.key !== "Tab") return
      const root = dialogRef.current
      if (!root) return
      const items = [...root.querySelectorAll<HTMLElement>("button, a[href]")].filter(
        (item) => !item.hasAttribute("disabled"),
      )
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      const focused = document.activeElement
      if (event.shiftKey && focused === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && focused === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", onKey)
    return () => {
      window.cancelAnimationFrame(frame)
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", onKey)
    }
  }, [activeId])

  function openNote(note: FieldNote, trigger: HTMLAnchorElement) {
    triggerRef.current = trigger
    const hash = `#note-${note.id}`
    if (window.location.hash !== hash) {
      history.pushState(null, "", noteUrl(note.id))
    }
    setActiveId(note.id)
  }

  function showNote(note: FieldNote) {
    if (window.location.hash !== `#note-${note.id}`) {
      history.pushState(null, "", noteUrl(note.id))
    }
    setActiveId(note.id)
  }

  return (
    <Section id="notes" index="05" title="Field Notes" dek={notesIntro}>
      <ol className="border-t border-line">
        {notes.map((note, index) => (
          <li key={note.id} className="border-b border-line">
            <a
              href={noteUrl(note.id)}
              aria-haspopup="dialog"
              aria-expanded={activeId === note.id}
              aria-controls="field-note-dialog"
              className="group grid w-full gap-3 py-7 text-left md:grid-cols-12 md:items-baseline md:gap-8"
              onClick={(event) => {
                if (
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey ||
                  event.button !== 0
                ) {
                  return
                }
                event.preventDefault()
                openNote(note, event.currentTarget)
              }}
            >
              <p className="font-mono text-[11px] tracking-[0.16em] text-brass md:col-span-1">
                {String(index + 1).padStart(2, "0")}
              </p>
              <span className="md:col-span-9">
                <span className="block text-xl tracking-[-0.02em] text-ink transition-colors group-hover:text-brass">
                  {note.title}
                </span>
                <span className="mt-3 block max-w-2xl text-[15px] leading-relaxed text-muted">
                  {note.lede}
                </span>
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass md:col-span-2 md:text-right">
                Read
              </span>
            </a>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-sm text-muted">
        Shorter notes on{" "}
        <a
          href={profile.x}
          target="_blank"
          rel="me noreferrer noopener"
          className="text-ink underline decoration-transparent underline-offset-4 transition-colors hover:text-brass hover:decoration-brass"
        >
          X, {profile.xHandle}
        </a>
      </p>
      {active
        ? createPortal(
            <NoteReader
              note={active}
              index={activeIndex}
              dialogRef={dialogRef}
              titleRef={titleRef}
              onClose={closeNote}
              onShow={showNote}
            />,
            document.body,
          )
        : null}
    </Section>
  )
}

function NoteReader({
  note,
  index,
  dialogRef,
  titleRef,
  onClose,
  onShow,
}: {
  note: FieldNote
  index: number
  dialogRef: RefObject<HTMLDivElement | null>
  titleRef: RefObject<HTMLHeadingElement | null>
  onClose: () => void
  onShow: (note: FieldNote) => void
}) {
  const previous = index > 0 ? notes[index - 1] : null
  const next = index < notes.length - 1 ? notes[index + 1] : null

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-canvas/80 backdrop-blur-sm" onClick={onClose} />
      <div
        id="field-note-dialog"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="field-note-title"
        className="relative flex h-full w-full flex-col bg-canvas md:w-[min(36rem,100%)] md:border-l md:border-line"
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass">
            Field note {String(index + 1).padStart(2, "0")} / {String(notes.length).padStart(2, "0")}
          </p>
          <button
            type="button"
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        <div key={note.id} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-8 sm:px-8">
          <h2
            id="field-note-title"
            ref={titleRef}
            tabIndex={-1}
            className="text-balance text-[1.75rem] leading-[1.2] tracking-[-0.03em] text-ink outline-none sm:text-3xl"
          >
            {note.title}
          </h2>
          <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-ink">
            {note.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="flex shrink-0 border-t border-line">
          <button
            type="button"
            className="flex-1 border-r border-line px-5 py-4 text-left font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:text-brass disabled:text-faint disabled:hover:text-faint"
            disabled={!previous}
            onClick={() => previous && onShow(previous)}
          >
            Previous
          </button>
          <button
            type="button"
            className="flex-1 px-5 py-4 text-right font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:text-brass disabled:text-faint disabled:hover:text-faint"
            disabled={!next}
            onClick={() => next && onShow(next)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
