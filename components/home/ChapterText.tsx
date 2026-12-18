import type { Project } from "@/content/projects";
import { TransitionLink } from "@/components/layout/PageTransition";
import { ArrowRight } from "@/components/ui/Icons";

const pad = (n: number) => String(n).padStart(2, "0");

export function ChapterText({ p, i, total, tone = "dark", linkHidden = false }: { p: Project; i: number; total: number; tone?: "dark" | "light"; linkHidden?: boolean }) {
  const muted = tone === "light" ? "text-ivory/85" : "text-taupe-ink";
  return (
    <>
      <p className={`label ${muted}`}>
        {pad(i + 1)} / {pad(total)}
        {p.latest && (
          <span className={`ml-4 inline-flex items-center gap-2 ${tone === "light" ? "text-ivory" : "text-espresso"}`}>
            <span aria-hidden className="inline-block size-1.5 rounded-full bg-amber" /> Latest
          </span>
        )}
      </p>
      <h3 className="mt-5 font-display text-h1">{p.name}</h3>
      <p className={`label mt-5 ${muted}`}>
        {p.area} — {p.type}
      </p>
      <ul className={`mt-6 flex flex-wrap gap-x-3 gap-y-1 text-small ${muted}`}>
        {p.highlights.map((h, k) => (
          <li key={h} className="flex items-center gap-3">
            {k > 0 && <span aria-hidden>·</span>}
            {h}
          </li>
        ))}
      </ul>
      <TransitionLink
        href={`/homes/${p.slug}`}
        className="group mt-10 inline-flex min-h-11 items-center gap-3 text-base"
        aria-hidden={linkHidden || undefined}
        tabIndex={linkHidden ? -1 : undefined}
        aria-label={linkHidden ? undefined : `View ${p.name}`}
      >
        <span className="link-grow">View home</span>
        <ArrowRight className="transition-transform duration-400 ease-gk group-hover:translate-x-1" />
      </TransitionLink>
    </>
  );
}
