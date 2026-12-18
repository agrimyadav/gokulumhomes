import { site, telHref, mailHref } from "@/content/site";
import { WhatsAppLink } from "./WhatsAppLink";
import { Lines } from "@/components/ui/Lines";
import { Instagram, Phone, WhatsApp } from "@/components/ui/Icons";
import { MapFacade } from "./MapFacade";
import { TransitionLink } from "./PageTransition";
import { NAV } from "@/content/nav";

/** Contact + footer, on every page. Espresso ground. */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="contact" className="on-dark relative z-10 bg-espresso text-ivory" aria-labelledby="contact-title">
      <div className="mx-auto max-w-page page-x pt-section">
        <p className="label text-mist">Contact</p>
        <Lines
          as="h2"
          id="contact-title"
          lines={[
            "Visit us at",
            <>
              8, Bodhi <em>Marg</em>.
            </>,
          ]}
          className="mt-6 font-display text-h1"
        />

        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5" data-reveal="fade">
            <address className="not-italic text-lead text-ivory/90">
              {site.contact.addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <p className="mt-3 text-small text-mist">{site.contact.hours}</p>

            <dl className="mt-10 space-y-5 border-t hairline pt-8">
              <div>
                <dt className="label text-mist">Call</dt>
                <dd className="mt-1">
                  <a href={telHref} className="link-grow text-lead">
                    {site.contact.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label text-mist">Write</dt>
                <dd className="mt-1">
                  <a href={mailHref} className="link-grow text-lead">
                    {site.contact.email}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-10 flex flex-wrap gap-3">
              <WhatsAppLink className="btn btn-solid">
                <WhatsApp className="text-lg" /> WhatsApp us
              </WhatsAppLink>
              <a href={telHref} className="btn btn-ghost">
                <Phone /> Call now
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7" data-reveal="fade" style={{ ["--delay" as string]: "120ms" }}>
            <MapFacade />
          </div>
        </div>

        <div className="mt-section flex flex-col gap-10 border-t hairline py-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-display text-[2.5rem] leading-none">Gokulum Homes</p>
            <p className="mt-3 text-small text-mist">{site.motto.join(" · ")} — since {site.founded}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-small">
              {NAV.map((n) => (
                <li key={n.href}>
                  <TransitionLink href={n.href} className="link-grow inline-block py-2">
                    {n.label}
                  </TransitionLink>
                </li>
              ))}
              <li>
                <a href={site.social[0].href} target="_blank" rel="noopener" className="link-grow inline-flex items-center gap-2 py-2">
                  <Instagram /> Instagram
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="flex flex-col gap-2 border-t hairline py-6 pb-24 text-small text-mist sm:flex-row sm:justify-between lg:pb-6">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Images are of homes built by Gokulum Homes unless marked as visualisations.</p>
        </div>
      </div>
    </footer>
  );
}
