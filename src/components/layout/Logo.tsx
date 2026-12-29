import Image from "next/image";
import { assets } from "@/lib/site";

type LogoProps = {
  /** Tailwind height utility for the full logo canvas, e.g. `h-[60px]`. Width follows the original 3:2 aspect ratio. */
  className?: string;
  alt?: string;
  loading?: "eager" | "lazy";
};

/**
 * Proposed Deogiri Hospital logo (pending hospital approval).
 *
 * Renders the supplied master artwork `public/images/deogiri-hospital-logo.png`
 * (1536×1024, white background) directly — no recreation, recolouring or
 * distortion. The full canvas is kept with `object-contain`, so proportions and
 * clarity match the source file; the height utilities choose a size that keeps
 * the visible lockup balanced in the header, footer and drawer.
 */
export function Logo({
  className = "h-[60px]",
  alt = assets.hospitalLogo.alt,
  loading = "eager",
}: LogoProps) {
  return (
    <Image
      src={assets.hospitalLogo.src}
      alt={alt}
      width={assets.hospitalLogo.width}
      height={assets.hospitalLogo.height}
      loading={loading}
      sizes="(min-width: 1280px) 144px, (min-width: 1200px) 138px, (min-width: 640px) 102px, (min-width: 380px) 90px, 84px"
      className={`${className} w-auto shrink-0 select-none object-contain`}
    />
  );
}
