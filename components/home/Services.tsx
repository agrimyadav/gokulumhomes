import { site } from "@/content/site";
import { Lines } from "@/components/ui/Lines";
import { Img } from "@/components/ui/Img";
import { ServicesList } from "./ServicesList";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative z-10 bg-ivory">
      <div className="mx-auto max-w-page page-x py-section">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label text-taupe-ink">Services</p>
            <Lines id="services-title" lines={["From the first drawing", <>to the last <em>cushion</em>.</>]} className="mt-6 font-display text-h1" />
          </div>
          <p className="max-w-text self-end text-lead text-taupe-ink lg:col-span-4 lg:col-start-9" data-reveal="fade">
            Everything a home needs, under one family name.
          </p>
        </div>
        <ServicesList
          items={site.services.map((s) => ({ title: s.title, body: s.body }))}
          images={site.services.map((s) => (
            <Img key={s.title} src={s.image} alt="" fill sizes="(min-width: 1024px) 28vw, 1px" className="object-cover" />
          ))}
        />
      </div>
    </section>
  );
}
