import { useEffect, useRef, useState } from "react"
import { posts, profile } from "../content"
import Section from "./Section"

type Post = (typeof posts)[number]

type Twttr = {
  ready?: (fn: () => void) => void
  widgets?: {
    createTweet: (
      id: string,
      element: HTMLElement,
      options?: Record<string, unknown>,
    ) => Promise<HTMLElement | undefined>
  }
}

declare global {
  interface Window {
    twttr?: Twttr
  }
}

let widgetsPromise: Promise<Twttr | null> | null = null

function loadTwitterWidgets(): Promise<Twttr | null> {
  if (window.twttr?.widgets?.createTweet) return Promise.resolve(window.twttr)
  if (widgetsPromise) return widgetsPromise

  widgetsPromise = new Promise((resolve) => {
    const done = () => {
      const twttr = window.twttr
      if (!twttr) {
        resolve(null)
        return
      }
      if (!twttr.ready) {
        resolve(twttr)
        return
      }
      let settled = false
      const finish = () => {
        if (settled) return
        settled = true
        resolve(window.twttr ?? null)
      }
      twttr.ready(finish)
      window.setTimeout(finish, 4000)
    }

    const existing = document.getElementById("twitter-wjs")
    if (existing) {
      existing.addEventListener("load", done)
      existing.addEventListener("error", () => resolve(null))
      return
    }

    const script = document.createElement("script")
    script.id = "twitter-wjs"
    script.async = true
    script.src = "https://platform.twitter.com/widgets.js"
    script.onload = done
    script.onerror = () => resolve(null)
    document.body.appendChild(script)
  })

  return widgetsPromise
}

function XPost({ post }: { post: Post }) {
  const slotRef = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState(false)
  const paragraphs = post.text.split("\n\n")

  useEffect(() => {
    const slot = slotRef.current
    if (!slot) return
    let cancelled = false
    let widget: HTMLElement | undefined

    loadTwitterWidgets()
      .then(async (twttr) => {
        if (cancelled || !twttr?.widgets?.createTweet) return
        const width = Math.max(250, Math.min(550, Math.floor(slot.clientWidth || 480)))
        const el = await twttr.widgets.createTweet(post.id, slot, {
          theme: "dark",
          dnt: true,
          conversation: "none",
          align: "left",
          width,
        })
        if (cancelled) {
          el?.remove()
          return
        }
        if (!el) return
        widget = el

        const look = (tries: number) => {
          if (cancelled) return
          if (el.offsetHeight > 80) {
            setLive(true)
            return
          }
          if (tries >= 5) {
            el.remove()
            return
          }
          window.setTimeout(() => look(tries + 1), 400)
        }
        window.setTimeout(() => look(0), 350)
      })
      .catch(() => {
        // The quoted card stays on the page.
      })

    return () => {
      cancelled = true
      widget?.remove()
    }
  }, [post.id])

  return (
    <li className="border-b border-line py-6">
      <a
        href={post.href}
        target="_blank"
        rel="noreferrer noopener"
        className={live ? "hidden" : "group block"}
      >
        <div className="flex items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
          <span>{profile.xHandle}</span>
          <time dateTime={post.dateTime}>{post.date}</time>
        </div>
        <blockquote className="mt-4 text-lg leading-relaxed text-ink">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className={index === 0 ? "" : "mt-3"}>
              {paragraph}
            </p>
          ))}
        </blockquote>
        {"note" in post && post.note ? (
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
            {post.note}
          </p>
        ) : null}
        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-brass transition-colors group-hover:text-ink">
          View post
        </p>
      </a>
      <div ref={slotRef} className={live ? "tweet-slot" : "h-0 overflow-hidden"} />
    </li>
  )
}

export default function Notes() {
  return (
    <Section id="notes" index="04" title="On X" dek="A few recent posts.">
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <a
          href={profile.x}
          target="_blank"
          rel="me noreferrer noopener"
          className="group block border border-line bg-panel px-6 py-6 transition-colors hover:border-brass lg:col-span-4"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brass">Profile</p>
          <p className="mt-3 text-2xl tracking-[-0.03em] text-ink">{profile.xHandle}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            The rest of the posts are on my profile.
          </p>
        </a>
        <ul className="border-t border-line lg:col-span-8">
          {posts.map((post) => (
            <XPost key={post.id} post={post} />
          ))}
        </ul>
      </div>
    </Section>
  )
}
