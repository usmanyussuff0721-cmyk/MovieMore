import { useState } from "react";

// Lazy: no YouTube iframe (and no tracking) until the user presses play.
export default function Trailer({ video, title }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div id="trailer" className="aspect-video overflow-hidden rounded-[18px] bg-[#2A2547]">
      {playing ? (
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${video.key}?autoplay=1&rel=0`}
          title={`${title} trailer`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <div className="grid h-full place-items-center">
          <button type="button" aria-label={`Play ${title} trailer`} onClick={() => setPlaying(true)} className="grid size-16 place-items-center rounded-full bg-white md:size-[76px]">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#1B1730" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
          </button>
        </div>
      )}
    </div>
  );
}
