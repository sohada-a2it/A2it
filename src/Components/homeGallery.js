"use client";
import React, { useState } from "react";
import { SlideshowLightbox } from 'lightbox.js-react';


const images = [
  "/images/gal1.jpeg",
  "/images/gal2.jpeg",
  "/images/gal3.jpeg",
  "/images/gal4.jpeg",
  "/images/gal5.jpeg",
  "/images/gal6.jpeg",
  "/images/gal7.jpeg",
  "/images/gal8.jpeg",
  "/images/gal9.jpeg",
  "/images/gal10.jpeg",
];

export default function HomeGallery() {
  const [visibleCount, setVisibleCount] = useState(4);
  const [index, setIndex] = useState(-1);

  const visibleImages = images.slice(0, visibleCount);

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + 4, images.length));
  };

  const handleShowLess = () => {
    setVisibleCount(4);
  };

  return (
    <div className="py-10">
      <div className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mx-auto">
        {visibleImages.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Gallery ${idx + 1}`}
            className="w-full h-48 object-cover rounded transform transition-transform duration-300 hover:scale-110 border-2 cursor-pointer"
            onClick={() => setIndex(idx)}
          />
        ))}
      </div>

      <div className="text-center">
        {visibleCount < images.length ? (
          <button
            onClick={handleShowMore}
            className="mt-6 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Show More
          </button>
        ) : (
          <button
            onClick={handleShowLess}
            className="mt-6 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Show Less
          </button>
        )}
      </div>

      {index >= 0 && (
        <Lightbox
          slides={images.map((i) => ({ src: i }))}
          open={index >= 0}
          index={index}
          close={() => setIndex(-1)}
        />
      )}
    </div>
  );
}
