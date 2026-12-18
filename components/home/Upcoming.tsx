import { site } from "@/content/site";
import { Lines } from "@/components/ui/Lines";
import { EnquiryForm } from "@/components/layout/EnquiryForm";
import { UPCOMING_ENQUIRY } from "@/lib/enquiry";

/** Replaces the old site's empty "Upcoming Projects": a private register of interest. */
export function Upcoming() {
  return (
    <section id="upcoming" aria-labelledby="upcoming-title" className="relative z-10 bg-ivory">
      <div className="mx-auto grid max-w-page gap-14 page-x py-section lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <p className="label text-taupe-ink">Upcoming</p>
          <Lines id="upcoming-title" lines={site.upcoming.heading} className="mt-6 font-display text-h1" />
          <p className="mt-8 max-w-text text-lead text-taupe-ink" data-reveal="fade">
            {site.upcoming.body}
          </p>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 lg:pt-6" data-reveal="fade">
          <p className="font-display text-h3">Register your interest</p>
          <div className="mt-8">
            <EnquiryForm project={UPCOMING_ENQUIRY} fixedProject submitLabel="Register interest" />
          </div>
        </div>
      </div>
    </section>
  );
}
