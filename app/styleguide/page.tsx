import type { Metadata } from "next";
import { Lines } from "@/components/ui/Lines";
import { Img } from "@/components/ui/Img";

export const metadata: Metadata = { title: "Styleguide", robots: { index: false, follow: false } };

const colours = [
  { name: "ivory", hex: "#F4EFE7", use: "Main background", cls: "bg-ivory", dark: false },
  { name: "stone", hex: "#E4DCD0", use: "Alternate sections, cards", cls: "bg-stone", dark: false },
  { name: "taupe", hex: "#8C7F72", use: "Hairlines, large type only", cls: "bg-taupe", dark: true },
  { name: "taupe-ink", hex: "#665A50", use: "Secondary text (AA on ivory & stone)", cls: "bg-taupe-ink", dark: true },
  { name: "espresso", hex: "#1E1B18", use: "Text, dark sections, footer", cls: "bg-espresso", dark: true },
  { name: "mist", hex: "#A89C8F", use: "Secondary text on espresso", cls: "bg-mist", dark: true },
  { name: "amber", hex: "#C39A62", use: "Accents only, never a fill", cls: "bg-amber", dark: true },
  { name: "amber-deep", hex: "#8A6A3E", use: "Focus ring on light grounds", cls: "bg-amber-deep", dark: true },
  { name: "slate", hex: "#5B6770", use: "Rare accent", cls: "bg-slate", dark: true },
];

const contrast = [
  ["espresso on ivory", "14.98 : 1", "AAA"],
  ["taupe-ink on ivory", "5.62 : 1", "AA"],
  ["taupe-ink on stone", "4.91 : 1", "AA"],
  ["ivory on espresso", "14.98 : 1", "AAA"],
  ["mist on espresso", "6.38 : 1", "AA"],
  ["amber on espresso", "6.63 : 1", "AA"],
  ["taupe on ivory", "3.40 : 1", "Large text / hairlines only"],
];

export default function Styleguide() {
  return (
    <div className="pt-32">
      <section className="mx-auto max-w-page page-x">
        <p className="label text-taupe-ink">Gokulum Homes — Styleguide</p>
        <Lines as="h1" lines={["Homes, quietly", <>extra<em>ordinary</em>.</>]} className="mt-6 font-display text-display" />
      </section>

      <section className="mx-auto mt-section max-w-page page-x" aria-labelledby="sg-colour">
        <h2 id="sg-colour" className="font-display text-h2">Colour</h2>
        <div className="mt-10 grid grid-cols-2 gap-px border hairline bg-[color-mix(in_srgb,var(--color-taupe)_35%,transparent)] md:grid-cols-3 lg:grid-cols-5">
          {colours.map((c) => (
            <div key={c.name} className="bg-ivory">
              <div className={`h-32 ${c.cls}`} />
              <div className="p-4">
                <p className="font-medium">{c.name}</p>
                <p className="text-small text-taupe-ink">{c.hex}</p>
                <p className="mt-2 text-small text-taupe-ink">{c.use}</p>
              </div>
            </div>
          ))}
        </div>
        <table className="mt-10 w-full max-w-2xl text-small">
          <caption className="label mb-3 text-left text-taupe-ink">Contrast (WCAG 2.1)</caption>
          <tbody>
            {contrast.map(([a, b, c]) => (
              <tr key={a} className="border-t hairline">
                <td className="py-3">{a}</td>
                <td className="py-3 tabular-nums">{b}</td>
                <td className="py-3 text-taupe-ink">{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mx-auto mt-section max-w-page page-x" aria-labelledby="sg-type">
        <h2 id="sg-type" className="font-display text-h2">Type</h2>
        <div className="mt-10 divide-y divide-[color-mix(in_srgb,var(--color-taupe)_35%,transparent)] border-y hairline">
          {[
            ["Display · Instrument Serif · clamp(52px → 160px)", <p key="d" className="font-display text-display">Since 1990</p>],
            ["H1 · clamp(44px → 112px)", <p key="1" className="font-display text-h1">A handful of <em>homes</em></p>],
            ["H2 · clamp(36px → 76px)", <p key="2" className="font-display text-h2">Each one finished to the last detail.</p>],
            ["H3 · clamp(26px → 44px)", <p key="3" className="font-display text-h3">The Park Residence</p>],
            ["Lead · Inter Tight · 18–22px", <p key="l" className="max-w-2xl text-lead">We work on only a few homes at a time, and finish each one fully: the architecture, the interiors, the furnishing.</p>],
            ["Body · 16px / 1.65", <p key="b" className="max-w-text">Warm ivory walls, greige stone and amber light along every ceiling. The relationship does not end at the handover.</p>],
            ["Small · 15px", <p key="s" className="text-small text-taupe-ink">8, Bodhi Marg, DLF Phase I, Gurugram</p>],
            ["Label · 14px · 0.2em", <p key="lb" className="label text-taupe-ink">DLF Phase I — Builder floor</p>],
          ].map(([k, v]) => (
            <div key={String(k)} className="grid gap-4 py-8 lg:grid-cols-12">
              <p className="text-small text-taupe-ink lg:col-span-3">{k}</p>
              <div className="lg:col-span-9">{v}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-section max-w-page page-x" aria-labelledby="sg-ui">
        <h2 id="sg-ui" className="font-display text-h2">Interface</h2>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button className="btn btn-solid">Enquire</button>
          <button className="btn btn-ghost">View home</button>
          <a href="#sg-ui" className="link-underline">Underlined link</a>
          <a href="#sg-ui" className="link-grow">Hover link</a>
        </div>
        <div className="on-dark mt-10 flex flex-wrap items-center gap-4 bg-espresso p-10 text-ivory">
          <button className="btn btn-solid">WhatsApp us</button>
          <button className="btn btn-ghost">Call now</button>
          <span className="label text-mist">Label on espresso</span>
        </div>
      </section>

      <section className="mx-auto mt-section max-w-page page-x pb-section" aria-labelledby="sg-motion">
        <h2 id="sg-motion" className="font-display text-h2">Motion</h2>
        <p className="mt-4 max-w-text text-taupe-ink">One easing family, cubic-bezier(0.22, 1, 0.36, 1). Reveals 0.8–1.4s, interface 0.3–0.5s.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden" data-reveal="curtain">
              <Img src="/media/latest/bedroom-01.jpg" alt="Master bedroom" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 label text-taupe-ink">Curtain reveal</figcaption>
          </figure>
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden" data-reveal="drift">
              <Img src="/media/latest/sheers.jpg" alt="Sheer curtains" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 label text-taupe-ink">Slow drift</figcaption>
          </figure>
          <figure className="flex flex-col justify-end">
            <Lines as="p" lines={["Line", "by line,", "from a mask."]} className="font-display text-h2" />
            <figcaption className="mt-3 label text-taupe-ink">Line rise</figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
