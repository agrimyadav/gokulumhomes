import { projects, type Project } from "@/content/projects";
import { isHiRes } from "@/content/media";
import { Lines } from "@/components/ui/Lines";
import { Img } from "@/components/ui/Img";
import { TransitionLink } from "@/components/layout/PageTransition";
import { PinnedChapter } from "./PinnedChapter";
import { ChapterText } from "./ChapterText";

function FramedChapter({ p, i, total, mobileOnly }: { p: Project; i: number; total: number; mobileOnly?: boolean }) {
  const flip = i % 2 === 1;
  return (
    <article
      aria-labelledby={mobileOnly ? undefined : `ch-${p.slug}`}
      className={`mx-auto grid max-w-page gap-10 page-x py-16 sm:py-20 lg:grid-cols-12 lg:gap-8 lg:py-32 ${mobileOnly ? "lg:hidden" : ""}`}
    >
      <TransitionLink
        href={`/homes/${p.slug}`}
        className={`block lg:col-span-6 ${flip ? "lg:col-start-1" : "lg:col-start-7"} lg:row-start-1`}
        data-cursor="View"
        tabIndex={-1}
        aria-hidden
      >
        <div className="border hairline p-2.5 sm:p-3">
          <div className="relative aspect-[4/5] overflow-hidden bg-stone" data-reveal="drift">
            <Img
              src={p.cover.src}
              alt={p.cover.alt}
              fill
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        {p.renders && <p className="label mt-3 text-taupe-ink">Architectural visualisation</p>}
      </TransitionLink>
      <div
        id={mobileOnly ? undefined : `ch-${p.slug}`}
        className={`flex flex-col justify-end lg:row-start-1 lg:col-span-5 ${flip ? "lg:col-start-8" : "lg:col-start-1"}`}
        data-reveal="fade"
      >
        <ChapterText p={p} i={i} total={total} />
      </div>
    </article>
  );
}

/** "Selected homes": each home a chapter; full-resolution ones open to full bleed. */
export function Showcase() {
  const total = projects.length;
  return (
    <section id="homes" aria-labelledby="homes-title" className="relative z-10 bg-ivory">
      <div className="mx-auto grid max-w-page gap-8 page-x pb-8 pt-section lg:grid-cols-12 lg:pb-16">
        <div className="lg:col-span-8">
          <p className="label text-taupe-ink">Selected homes</p>
          <Lines
            id="homes-title"
            lines={["A handful of homes,", <>each one <em>finished</em>.</>]}
            className="mt-6 font-display text-h1"
          />
        </div>
        <p className="max-w-text self-end text-lead text-taupe-ink lg:col-span-4" data-reveal="fade">
          Builder floors in DLF Phase I and Phase IV, designed, built and furnished by us. Our newest home first.
        </p>
      </div>

      {projects.map((p, i) =>
        isHiRes(p.cover.src) ? (
          <div key={p.slug}>
            <PinnedChapter
              p={p}
              image={<Img src={p.cover.src} alt={p.cover.alt} fill sizes="100vw" quality={85} className="object-cover" />}
              text={<ChapterText p={p} i={i} total={total} />}
              textLight={<ChapterText p={p} i={i} total={total} tone="light" linkHidden />}
            />
            <FramedChapter p={p} i={i} total={total} mobileOnly />
          </div>
        ) : (
          <FramedChapter key={p.slug} p={p} i={i} total={total} />
        ),
      )}
    </section>
  );
}
