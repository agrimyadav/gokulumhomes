import { site } from "@/content/site";
import { Lines } from "@/components/ui/Lines";
import { CountUp } from "@/components/ui/CountUp";
import { Img } from "@/components/ui/Img";

/** Philosophy, three figures, and the short company story (the "About" anchor). */
export function Statement() {
  const { statement, about } = site;
  return (
    <section id="about" aria-labelledby="statement-title" className="hero-follow relative z-10 bg-ivory">
      <div className="mx-auto max-w-page page-x py-section">
        <p className="label text-taupe-ink" data-reveal="fade">
          {site.motto.join(" · ")}
        </p>
        <Lines
          id="statement-title"
          lines={statement.lines}
          className="mt-8 max-w-[18ch] font-display text-h1 lg:max-w-none"
        />

        <dl className="mt-20 grid grid-cols-1 border-t hairline sm:grid-cols-3 lg:mt-28">
          {statement.stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col py-8 sm:py-10 ${i > 0 ? "border-t hairline sm:border-l sm:border-t-0 sm:pl-8" : ""} ${i < 2 ? "sm:pr-8" : ""}`}
              data-reveal="fade"
              style={{ ["--delay" as string]: `${i * 120}ms` }}
            >
              <dt className="label text-taupe-ink">{s.label}</dt>
              <dd className="order-first mt-3 font-display text-h2">
                {s.value == null ? (
                  s.text
                ) : s.value === site.founded ? (
                  <>
                    {s.prefix}
                    {s.value}
                  </>
                ) : (
                  <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} />
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-section grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="relative aspect-[4/5] overflow-hidden lg:col-span-5" data-reveal="curtain">
            <Img
              src="/media/latest/sheers.jpg"
              alt="Sheer curtains drawn along a marble-floored room, a dark armchair by the window"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-end lg:col-span-5 lg:col-start-8">
            <p className="label text-taupe-ink">About</p>
            <Lines as="h3" lines={about.heading} className="mt-6 font-display text-h2" />
            <div className="mt-10 max-w-text space-y-5 text-lead" data-reveal="fade">
              {about.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
