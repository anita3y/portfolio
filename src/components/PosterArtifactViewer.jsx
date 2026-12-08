import { POSTER_FRAMES } from "../data/play/posters.js";

/** Simple vertical scroll through poster images — no scrubber / slider. */
export default function PosterArtifactViewer() {
  if (!POSTER_FRAMES.length) return null;

  return (
    <div className="poster-artifact poster-artifact--scroll" aria-label="Poster designs">
      <div className="poster-artifact__scroll">
        {POSTER_FRAMES.map((frame) => (
          <figure key={frame.src} className="poster-artifact__item">
            <img
              className="poster-artifact__img"
              src={frame.src}
              alt={frame.alt}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          </figure>
        ))}
      </div>
    </div>
  );
}
