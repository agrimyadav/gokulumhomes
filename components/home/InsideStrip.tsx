import { Lines } from "@/components/ui/Lines";
import { Img } from "@/components/ui/Img";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { imageMeta } from "@/content/media";
import { HorizontalTrack } from "./HorizontalTrack";

type Item =
  | { kind: "img"; src: string; alt: string; caption: string }
  | { kind: "video"; src: string; poster: string; caption: string; label: string };

const items: Item[] = [
  { kind: "img", src: "/media/latest/living-room-01.jpg", alt: "Living room under an amber cove ceiling, with curved sofas and slate-blue armchairs", caption: "Living room, amber cove" },
  { kind: "video", src: "/media/latest/living-loop-01", poster: "/media/latest/living-loop-01-poster.jpg", caption: "Afternoon in the living room", label: "Slow pan across the living room" },
  { kind: "img", src: "/media/latest/bedroom-01.jpg", alt: "Master bedroom with a fabric-panelled wall and bedside lamps", caption: "Master bedroom" },
  { kind: "img", src: "/media/latest/courtyard-deck.jpg", alt: "Timber courtyard deck lined with tropical planting", caption: "Courtyard deck" },
  { kind: "img", src: "/media/latest/sheers.jpg", alt: "Floor-to-ceiling sheer curtains along a marble floor", caption: "Sheers, floor to ceiling" },
  { kind: "img", src: "/media/latest/bath.jpg", alt: "Freestanding white bath against grey stone", caption: "Freestanding bath" },
  { kind: "img", src: "/media/latest/bedroom-02.jpg", alt: "Master bedroom seen from the window, a patterned rug over marble", caption: "Morning light" },
  { kind: "img", src: "/media/latest/balcony.jpg", alt: "Balcony with a curved railing and a sculpted tree", caption: "Balcony" },
  { kind: "img", src: "/media/latest/facade-dusk.jpg", alt: "The façade at dusk, planted balconies lit warm", caption: "At dusk" },
];

/** Interior moments from the newest home. Desktop: moves with vertical scroll. Mobile: swipe. */
export function InsideStrip() {
  return (
    <section aria-labelledby="inside-title" className="relative z-10 bg-stone">
      <HorizontalTrack
        heading={
          <div className="flex w-[82vw] shrink-0 snap-start self-stretch flex-col justify-between pr-6 sm:w-[60vw] lg:w-[30vw] lg:pr-16">
            <p className="label text-taupe-ink">Inside the home</p>
            <div>
              <Lines id="inside-title" lines={["Inside", <><em>Luxera</em>.</>]} className="font-display text-h1" />
              <p className="mt-6 max-w-xs text-taupe-ink">
                Stone, fabric and amber light. A few moments from our newest home in DLF Phase IV.
              </p>
            </div>
          </div>
        }
      >
        {items.map((it) => {
          const portrait = it.kind === "video" || imageMeta(it.src).height > imageMeta(it.src).width;
          return (
            <figure
              key={it.caption}
              className={`flex shrink-0 snap-start flex-col ${portrait ? "w-[72vw] sm:w-[44vw] lg:w-[clamp(16rem,22vw,26rem)]" : "w-[86vw] sm:w-[60vw] lg:w-[clamp(22rem,34vw,38rem)]"}`}
            >
              <div className={`relative overflow-hidden bg-espresso/10 ${portrait ? "aspect-[3/4]" : "aspect-[6/5]"} lg:aspect-auto lg:h-[62vh]`}>
                {it.kind === "img" ? (
                  <Img src={it.src} alt={it.alt} fill sizes="(min-width: 1024px) 34vw, 86vw" className="object-cover" />
                ) : (
                  <LoopVideo src={it.src} poster={it.poster} label={it.label} sizes="(min-width: 1024px) 26rem, 72vw" />
                )}
              </div>
              <figcaption className="label mt-4 text-taupe-ink">{it.caption}</figcaption>
            </figure>
          );
        })}
      </HorizontalTrack>
    </section>
  );
}
