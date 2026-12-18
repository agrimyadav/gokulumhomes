import Image, { type ImageProps } from "next/image";
import { imageMeta } from "@/content/media";

type Props = Omit<ImageProps, "src" | "width" | "height" | "placeholder" | "blurDataURL"> & {
  src: string;
  alt: string;
  /** Fill the parent (parent must be positioned and sized). */
  fill?: boolean;
};

/** next/image with sizes and blur placeholder pulled from the media manifest. */
export function Img({ src, alt, fill, sizes = "100vw", quality = 75, className, ...rest }: Props) {
  const meta = imageMeta(src);
  const common = {
    src,
    alt,
    sizes,
    quality,
    className,
    placeholder: meta.blurDataURL ? ("blur" as const) : ("empty" as const),
    blurDataURL: meta.blurDataURL,
    ...rest,
  };
  return fill ? <Image {...common} fill /> : <Image {...common} width={meta.width} height={meta.height} />;
}
