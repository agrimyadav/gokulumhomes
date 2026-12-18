import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { Intro } from "@/components/home/Intro";
import { HeroDoorway } from "@/components/home/HeroDoorway";
import { Statement } from "@/components/home/Statement";
import { Showcase } from "@/components/home/Showcase";
import { InsideStrip } from "@/components/home/InsideStrip";
import { Services } from "@/components/home/Services";
import { Testimonials } from "@/components/home/Testimonials";
import { Upcoming } from "@/components/home/Upcoming";
import { Img } from "@/components/ui/Img";

export default function Home() {
  const latest = projects.find((p) => p.latest) ?? projects[0];
  return (
    <>
      <Intro />
      <HeroDoorway
        project={latest}
        still={<Img src={latest.video?.poster ?? latest.cover.src} alt="" fill sizes="100vw" quality={85} className="object-cover" />}
      />
      <Statement />
      <Showcase />
      <InsideStrip />
      <Services />
      <Testimonials items={site.testimonials} />
      <Upcoming />
    </>
  );
}
