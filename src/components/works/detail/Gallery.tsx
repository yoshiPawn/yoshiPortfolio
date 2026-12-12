"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { Frame } from "@/components/ui/Frame";
import type { MediaImage } from "@/types";

/** Screenshot grid with a native <dialog> viewer (Esc closes, arrows navigate). */
export function Gallery({ images }: { images: MediaImage[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const current = images[index];

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const step = (delta: number) => setIndex((i) => (i + delta + images.length) % images.length);

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((img, i) => (
          <li key={`${img.src}-${i}`}>
            <button
              type="button"
              onClick={() => open(i)}
              className="group block w-full text-left"
              aria-label={`${img.caption ?? img.alt} を拡大表示`}
            >
              <Frame as="figure" className="bg-surface p-2 transition-colors group-hover:border-azure">
                <div className="relative aspect-[4/3] overflow-hidden bg-holo-deep">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                    className="object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span aria-hidden className="absolute right-2 top-2 flex size-7 items-center justify-center bg-surface/90 opacity-0 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="size-3.5" strokeWidth={1.25} />
                  </span>
                </div>
                <figcaption className="flex items-baseline justify-between gap-3 px-1 pt-2">
                  <span className="text-sm">{img.caption ?? img.alt}</span>
                  <span className="font-mono text-[0.625rem] text-indigo">{String(i + 1).padStart(2, "0")}</span>
                </figcaption>
              </Frame>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label="画像ビューア"
        className="m-auto max-h-[92dvh] w-[min(96vw,80rem)] bg-holo-deep p-0 text-holo-text backdrop:bg-holo-deep/85"
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {current && (
          <figure className="flex flex-col">
            <div className="flex items-center justify-between border-b border-aqua/20 px-4 py-2">
              <span className="text-label text-aqua">
                IMAGE {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="flex size-10 items-center justify-center text-holo-dim hover:text-aqua"
                aria-label="閉じる"
              >
                <X className="size-5" strokeWidth={1.25} />
              </button>
            </div>
            <div className="relative h-[70dvh] w-full">
              <Image src={current.src} alt={current.alt} fill sizes="96vw" className="object-contain" />
            </div>
            <figcaption className="flex items-center justify-between gap-4 border-t border-aqua/20 px-4 py-2">
              <button
                type="button"
                onClick={() => step(-1)}
                className="flex size-10 items-center justify-center text-holo-dim hover:text-aqua disabled:opacity-30"
                aria-label="前の画像"
                disabled={images.length < 2}
              >
                <ChevronLeft className="size-5" strokeWidth={1.25} />
              </button>
              <span className="text-sm text-holo-text">{current.caption ?? current.alt}</span>
              <button
                type="button"
                onClick={() => step(1)}
                className="flex size-10 items-center justify-center text-holo-dim hover:text-aqua disabled:opacity-30"
                aria-label="次の画像"
                disabled={images.length < 2}
              >
                <ChevronRight className="size-5" strokeWidth={1.25} />
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
