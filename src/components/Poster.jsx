import { useState } from "react";
import { imageUrl } from "../api/tmdb.js";
import { colorFor } from "../utils/format.js";

// Real TMDB poster, or a flat colour tile with the title when there's no image (or it fails).
export default function Poster({ movie, alt = "", size = "w500", compact = false, className = "", children }) {
  const [failed, setFailed] = useState(false);
  const src = imageUrl(movie.poster_path, size);
  const showImage = src && !failed;

  return (
    <div
      className={`relative aspect-[2/3] overflow-hidden rounded-[14px] bg-skel transition-transform duration-200 ${className}`}
      style={showImage ? undefined : { background: colorFor(movie.title) }}
    >
      {showImage ? (
        <img
          src={src}
          srcSet={`${imageUrl(movie.poster_path, "w342")} 342w, ${imageUrl(movie.poster_path, "w500")} 500w`}
          sizes="(min-width: 1024px) 220px, 45vw"
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span className={`absolute inset-0 flex items-end font-display font-extrabold leading-none text-white ${compact ? "p-2 text-xs md:p-4 md:text-xl" : "p-4 text-xl"}`}>
          {movie.title}
        </span>
      )}
      {children}
    </div>
  );
}
