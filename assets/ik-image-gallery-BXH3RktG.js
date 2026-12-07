var e=`"use client";
// From Interaction Kit (https://github.com/armondschneider/interactionkit/blob/main/src/components/image-viewer/ImageGallery.tsx), MIT. Copyright (c) 2026 Armond Schneider.
// Adapted for Chloe's component shelf: file renamed for the shelf; relative imports point at this folder; styles come from the ImageViewer folder they share.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import type { CSSProperties, ReactNode } from "react";
import ImageViewer from "../ik-image-viewer/ik-image-viewer";
import styles from "../ik-image-viewer/styles.module.css";

export type ImageGalleryItem = {
  src: string;
  alt: string;
  thumbnailSrc?: string;
  caption?: ReactNode;
};

export type ImageGalleryProps = {
  /** Between one and four images. */
  images: readonly ImageGalleryItem[];
  className?: string;
  style?: CSSProperties;
  loading?: "eager" | "lazy";
};

/** A responsive grid of independent image viewers. */
export default function ImageGallery({ images, className = "", style, loading = "lazy" }: ImageGalleryProps) {
  if (images.length < 1 || images.length > 4) throw new RangeError("ImageGallery requires between 1 and 4 images.");

  return <div className={\`\${styles.gallery} \${className}\`} style={style} data-count={images.length} data-slot="image-gallery">
    {images.map((image, index) => <div className={styles.galleryItem} key={\`\${image.src}-\${index}\`}>
      <ImageViewer {...image} className={styles.galleryTrigger} loading={loading} />
    </div>)}
  </div>;
}
`;export{e as default};