import Image from "next/image";
import { ImageOff } from "lucide-react";
import type { MediaImage } from "@/types";
import { cn } from "@/lib/cn";

type ArchiveImageProps = {
  image: MediaImage | null;
  sizes: string;
  className?: string;
  /** cover = crop to fill, contain = show the whole image */
  fit?: "cover" | "contain";
  preload?: boolean;
  tone?: "classic" | "holo";
  hover?: boolean;
};

/**
 * Image that fills its (aspect-ratio) parent. When no image is registered,
 * renders a replaceable placeholder instead.
 */
export function ArchiveImage({
  image,
  sizes,
  className,
  fit = "cover",
  preload = false,
  tone = "classic",
  hover = false,
}: ArchiveImageProps) {
  if (!image) return <ImagePlaceholder tone={tone} className={className} />;
  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        preload={preload}
        loading={preload ? "eager" : undefined}
        style={image.position ? { objectPosition: image.position } : undefined}
        className={cn(
          fit === "cover" ? "object-cover" : "object-contain",
          hover && "transition-transform duration-700 ease-[var(--ease-archive)] group-hover:scale-[1.03]",
        )}
      />
    </div>
  );
}

export function ImagePlaceholder({
  tone = "classic",
  className,
  label = "IMAGE PENDING",
}: {
  tone?: "classic" | "holo";
  className?: string;
  label?: string;
}) {
  const holo = tone === "holo";
  return (
    <div
      role="img"
      aria-label="画像は準備中です"
      className={cn(
        "flex h-full w-full flex-col items-center justify-center gap-3",
        holo ? "bg-holo-panel text-holo-dim" : "surface-grid text-muted",
        className,
      )}
    >
      <ImageOff aria-hidden className="size-5" strokeWidth={1} />
      <span className="text-label">{label}</span>
    </div>
  );
}
