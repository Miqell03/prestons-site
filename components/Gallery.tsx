"use client";

import { useState } from "react";
import { ProductImage } from "./ProductImage";

/** Whole, uncropped product photos with large thumbnails. */
export function Gallery({ images, title }: { images: string[]; title: string }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="aspect-square overflow-hidden rounded-3xl border border-line bg-white">
        <ProductImage src={images[i]} alt={images.length > 1 ? `${title}, photo ${i + 1} of ${images.length}` : title} sizes="(min-width: 768px) 50vw, 100vw" priority />
      </div>
      {images.length > 1 && (
        <ul className="mt-3 flex gap-3" aria-label="More photos">
          {images.map((src, n) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setI(n)}
                aria-label={`Show photo ${n + 1}`}
                aria-pressed={i === n}
                className={`h-20 w-20 overflow-hidden rounded-xl border-2 bg-white ${i === n ? "border-choc" : "border-line"}`}
              >
                <ProductImage src={src} alt="" sizes="80px" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
