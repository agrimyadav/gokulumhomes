import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, getProject, nextProject, ON_REQUEST, type Project } from "@/content/projects";
import { imageMeta, isHiRes } from "@/content/media";
import { telHref, whatsappHref, site } from "@/content/site";
import { Lines } from "@/components/ui/Lines";
import { Img } from "@/components/ui/Img";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { ArrowRight, Phone, WhatsApp } from "@/components/ui/Icons";
import { EnquiryForm } from "@/components/layout/EnquiryForm";
import { EnquireButton } from "@/components/layout/EnquireButton";
import { TransitionLink } from "@/components/layout/PageTransition";
import { LightboxGallery } from "@/components/project/Lightbox";
import { JsonLd, residenceLd, breadcrumbLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/homes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const title = `${p.area} ${p.type.replace(/\b\w/g, (c) => c.toUpperCase())} — ${p.name}`;
  return {
    title,
    description: `${p.summary} ${p.name} by Gokulum Homes, ${p.area}, ${p.city}.`,
    alternates: { canonical: `/homes/${p.slug}` },
    openGraph: {
      title: `${title} | Gokulum Homes`,
      description: p.summary,
      url: `/homes/${p.slug}`,
      images: [{ url: `/media/og/${p.slug}.jpg`, width: 1200, height: 630, alt: p.cover.alt }],
    },
  };
}

function Hero({ p }: { p: Project }) {
  const hi = isHiRes(p.cover.src);
  const media = p.video ? (
    <LoopVideo src={p.video.src} poster={p.video.poster} eager sizes="(min-width: 1024px) 50vw, 100vw" label={`Walking through ${p.name}`} />
  ) : (
    <Img src={p.cover.src} alt={p.cover.alt} fill priority sizes={hi ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 40vw, 100vw"} quality={85} className="object-cover" />
  );

  return (
    <section aria-labelledby="project-title" className="relative lg:grid lg:min-h-screen lg:grid-cols-12">
      {/* Media */}
      {hi ? (
        <div className="relative h-[78svh] bg-stone lg:order-2 lg:col-span-6 lg:col-start-7 lg:h-auto lg:min-h-screen" data-header-dark-mobile>
          {media}
          <div aria-hidden className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-espresso/40 to-transparent lg:hidden" />
        </div>
      ) : (
        <div className="page-x pt-24 lg:order-2 lg:col-span-6 lg:col-start-7 lg:flex lg:items-center lg:py-28 lg:pr-[var(--spacing-gutter)]">
          <div className="w-full border hairline p-2.5 sm:p-3">
            <div className="relative aspect-[4/5] overflow-hidden bg-stone lg:aspect-auto lg:h-[72vh]" data-reveal="drift">
              {media}
            </div>
          </div>
          {p.renders && <p className="label mt-3 text-taupe-ink">Architectural visualisation</p>}
        </div>
      )}

      {/* Copy */}
      <div className="flex flex-col justify-end page-x pb-14 pt-10 lg:order-1 lg:col-span-6 lg:pb-[12vh] lg:pt-32">
        <TransitionLink href="/#homes" className="label link-grow self-start text-taupe-ink">
          ← All homes
        </TransitionLink>
        <p className="label mt-10 text-taupe-ink lg:mt-auto">
          {p.latest && (
            <span className="mr-4 inline-flex items-center gap-2 text-espresso">
              <span aria-hidden className="inline-block size-1.5 rounded-full bg-amber" /> Latest
            </span>
          )}
          {p.area} — {p.type}
        </p>
        <Lines as="h1" id="project-title" lines={[p.name]} className="mt-5 font-display text-h1" />
        <p className="mt-8 max-w-[36rem] text-lead" data-reveal="fade">
          {p.intro}
        </p>
        <div className="mt-10 flex flex-wrap gap-3" data-reveal="fade" style={{ ["--delay" as string]: "120ms" }}>
          <EnquireButton project={p.name} className="btn btn-solid">
            Enquire about this home
          </EnquireButton>
          <a href={whatsappHref(p.name)} target="_blank" rel="noopener" className="btn btn-ghost">
            <WhatsApp className="text-lg" /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

function Facts({ p }: { p: Project }) {
  const rows = [
    ["Type", p.facts.type],
    ["Location", p.facts.location],
    ["Configuration", p.facts.configuration],
    ["Size", p.facts.size],
    ["Status", p.facts.status],
  ];
  return (
    <section aria-label="Key facts" className="mx-auto max-w-page page-x">
      <dl className="grid grid-cols-2 border-y hairline sm:grid-cols-3 lg:grid-cols-5">
        {rows.map(([k, v], i) => (
          <div
            key={k}
            className={`flex flex-col gap-2 py-6 pr-4 lg:py-8 ${i > 0 ? "lg:border-l lg:pl-6" : ""} hairline ${i % 2 === 1 ? "border-l pl-4 sm:border-l-0 sm:pl-0" : ""} ${i >= 2 ? "border-t sm:border-t-0" : ""} ${i === 4 ? "col-span-2 sm:col-span-1" : ""}`}
          >
            <dt className="label text-taupe-ink">{k}</dt>
            <dd className={`order-first text-lead ${v === ON_REQUEST ? "text-taupe-ink" : ""}`}>{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Editorial placement on the 12-column grid; portraits sit narrower than landscapes. */
const PORTRAIT = [
  "lg:col-span-5 lg:col-start-2",
  "lg:col-span-4 lg:col-start-8 lg:mt-40",
  "lg:col-span-4 lg:col-start-3",
  "lg:col-span-5 lg:col-start-8 lg:mt-24",
];
const LANDSCAPE = ["lg:col-span-8 lg:col-start-3", "lg:col-span-7 lg:col-start-1"];

function Gallery({ p }: { p: Project }) {
  const items = p.gallery.map((g) => {
    const m = imageMeta(g.src);
    return { src: g.src, alt: g.alt, caption: g.caption, width: m.width, height: m.height };
  });
  return (
    <section aria-labelledby="gallery-title" className="mx-auto max-w-page page-x py-section">
      <div className="flex items-baseline justify-between">
        <h2 id="gallery-title" className="font-display text-h2">
          The home
        </h2>
        <p className="label text-taupe-ink">
          {items.length} {items.length === 1 ? "image" : p.renders ? "images" : "photographs"}
        </p>
      </div>
      <LightboxGallery items={items} title={p.name}>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 lg:mt-20 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-24">
          {(() => {
            let pc = 0, lc = 0;
            return items.map((it, i) => {
              const landscape = it.width > it.height;
              const place = landscape ? LANDSCAPE[lc++ % LANDSCAPE.length] : PORTRAIT[pc++ % PORTRAIT.length];
              const wide = landscape || i % 3 === 0;
              return { it, i, place, wide };
            });
          })().map(({ it, i, place, wide }) => {
            return (
              <li key={it.src} className={`${wide ? "col-span-2" : "col-span-1"} ${place}`}>
                <button
                  type="button"
                  data-lightbox-index={i}
                  data-cursor="View"
                  className="group block w-full text-left"
                  aria-label={`Open photograph ${i + 1}: ${it.alt}`}
                >
                  <span className="block overflow-hidden bg-stone" data-reveal="curtain" style={{ ["--delay" as string]: `${(i % 2) * 80}ms` }}>
                    <Img
                      src={it.src}
                      alt={it.alt}
                      sizes={wide ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 38vw, 50vw"}
                      className="h-auto w-full transition-transform duration-[1200ms] ease-gk group-hover:scale-[1.03]"
                    />
                  </span>
                  {it.caption && <span className="label mt-3 block text-taupe-ink">{it.caption}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </LightboxGallery>
      {p.renders && <p className="mt-10 text-small text-taupe-ink">These images are architectural visualisations. Photographs will follow.</p>}
    </section>
  );
}

function Features({ p }: { p: Project }) {
  return (
    <section aria-labelledby="features-title" className="bg-stone">
      <div className="mx-auto grid max-w-page gap-10 page-x py-section lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <p className="label text-taupe-ink">Features</p>
          <Lines as="h2" id="features-title" lines={["Finished,", <>down to the <em>detail</em>.</>]} className="mt-6 font-display text-h2" />
        </div>
        <ul className="grid border-t hairline sm:grid-cols-2 sm:gap-x-8 lg:col-span-7 lg:col-start-6">
          {p.features.map((f, i) => (
            <li key={f} className="flex items-baseline gap-5 border-b hairline py-5" data-reveal="fade" style={{ ["--delay" as string]: `${(i % 4) * 60}ms` }}>
              <span className="label w-6 text-taupe-ink">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-lead">{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Enquire({ p }: { p: Project }) {
  return (
    <section id="enquire" aria-labelledby="enquire-home-title" className="mx-auto grid max-w-page gap-14 page-x py-section lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5">
        <p className="label text-taupe-ink">Enquire</p>
        <Lines as="h2" id="enquire-home-title" lines={["Enquire about", <em key="n">{p.name}</em>]} className="mt-6 font-display text-h2" />
        <p className="mt-8 max-w-text text-taupe-ink">
          Leave your name and number and we will call you back, usually the same day. Or reach us directly.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={whatsappHref(p.name)} target="_blank" rel="noopener" className="btn btn-solid">
            <WhatsApp className="text-lg" /> WhatsApp
          </a>
          <a href={telHref} className="btn btn-ghost">
            <Phone /> {site.contact.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="lg:col-span-5 lg:col-start-8" data-reveal="fade">
        <EnquiryForm project={p.name} />
      </div>
    </section>
  );
}

function NextHome({ p }: { p: Project }) {
  const n = nextProject(p.slug);
  return (
    <section aria-label="Next home" className="border-t hairline">
      <TransitionLink href={`/homes/${n.slug}`} className="group mx-auto grid max-w-page items-end gap-8 page-x py-section lg:grid-cols-12" data-cursor="View">
        <div className="lg:col-span-6">
          <p className="label text-taupe-ink">Next home</p>
          <p className="mt-6 font-display text-h1">
            <span className="link-grow">{n.name}</span>
          </p>
          <p className="label mt-5 flex items-center gap-3 text-taupe-ink">
            {n.area} <ArrowRight className="text-base transition-transform duration-500 ease-gk group-hover:translate-x-2" />
          </p>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <div className="relative aspect-[16/10] overflow-hidden bg-stone" data-reveal="drift">
            <Img src={n.cover.src} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover transition-transform duration-[1400ms] ease-gk group-hover:scale-[1.03]" />
          </div>
        </div>
      </TransitionLink>
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps<"/homes/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  return (
    <>
      <JsonLd data={residenceLd(p)} />
      <JsonLd data={breadcrumbLd(p)} />
      <Hero p={p} />
      <Facts p={p} />
      <Gallery p={p} />
      <Features p={p} />
      <Enquire p={p} />
      <NextHome p={p} />
    </>
  );
}
