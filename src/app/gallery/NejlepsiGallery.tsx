'use client';

import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Image from 'next/image';
import img1 from '../../assets/imgHerna/gallery/a.webp';
import img2 from '../../assets/imgHerna/gallery/b.webp';
import img4 from '../../assets/imgHerna/gallery/c.webp';
import img5 from '../../assets/imgHerna/gallery/d.webp';
import img6 from '../../assets/imgHerna/gallery/e.webp';
import img7 from '../../assets/imgHerna/gallery/f.webp';
import img8 from '../../assets/imgHerna/gallery/g.webp';
import img9 from '../../assets/imgHerna/gallery/h.webp';
import type { JSX } from 'react';
import { useState } from 'react';

const images = [img1, img2, img4, img5, img6, img7, img8, img9];

export default function NejlepsiGallery(): JSX.Element {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const prevImage = (): void => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
    }
  };

  const nextImage = (): void => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % images.length);
    }
  };

  const closeLightbox = (): void => setSelectedIndex(null);

  return (
    <div className="max-w-7xl mx-auto p-6 pl-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {images.map((img, index) => (
          <div
            key={index}
            className="relative cursor-pointer overflow-hidden rounded-lg shadow-lg hover:scale-105 transition-transform"
            onClick={() => setSelectedIndex(index)}
          >
            <div className="relative h-[300px] w-[300px]">
              <Image src={img} alt={`img-${index}`} fill className="object-cover" unoptimized />
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 text-white p-2 rounded-full bg-black/50 hover:bg-black/70 z-10"
          >
            <X size={24} />
          </button>

          {/* Left arrow */}
          <button
            onClick={prevImage}
            className="absolute left-5 text-white p-2 rounded-full bg-black/50 hover:bg-black/70 z-10"
          >
            <ChevronLeft size={36} />
          </button>

          {/* Right arrow */}
          <button
            onClick={nextImage}
            className="absolute right-5 text-white p-2 rounded-full bg-black/50 hover:bg-black/70 z-10"
          >
            <ChevronRight size={36} />
          </button>

          {/* Image */}
          <div className="relative w-11/12 max-w-4xl h-[80vh]">
            <Image
              src={images[selectedIndex]}
              alt={`img-${selectedIndex}`}
              fill
              className="object-contain"
              unoptimized
            />
          </div>
        </div>
      )}
    </div>
  );
}
