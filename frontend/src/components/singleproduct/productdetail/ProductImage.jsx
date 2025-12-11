import React from "react";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function ProductImages({ images, mainImage, setMainImage, name }) {
  if (!images || images.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      {images.map((img, i) => {
        const url = img?.url
          ? img.url.startsWith("http") ? img.url : `${API_BASE_URL}/${img.url}`
          : img.startsWith("http") ? img : `${API_BASE_URL}/${img}`;

        return (
          <img
            key={i}
            src={url}
            alt={`${name} ${i + 1}`}
            className="w-20 h-20 object-cover rounded-md cursor-pointer hover:scale-105 transition-transform"
            onClick={() => setMainImage(url)}
          />
        );
      })}
    </div>
  );
}
