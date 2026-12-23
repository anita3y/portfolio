import { useEffect, useRef, useState } from "react";
import {
  CAROUSEL_ALBUMS,
  CAROUSEL_START_ID
} from "../data/play/carousel-albums.js";
import { assetUrl } from "../utils/assetUrl.js";
import { PlayPicker } from "./PlayStage.jsx";

const FOLDER_CLOSED = assetUrl("/hero/stickers/folder-closed.png");
const ENVELOPE_CLOSED = assetUrl("/hero/stickers/envelope-closed.png") + "?v=2";
const ABOUT_STAMP = assetUrl("/hero/stickers/about-stamp.png") + "?v=3";
const PROM_NIGHT = assetUrl("/play/stickers/prom-night.png");
const SKETCH_LEFT = assetUrl("/play/sketchbook/images/girl.jpg");
const SKETCH_RIGHT = assetUrl("/play/sketchbook/images/person.jpg");
const SHIRT_PHOTOS = [
  assetUrl("/play/nude-project/shirt-2.png"),
  assetUrl("/play/nude-project/shirt-3.jpg")
];

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/** Clamp a piece so its box stays inside the grey tray (full pad box). */
function trayDragBounds(el, poseX, poseY, inset = 6) {
  const tray = el?.closest?.(".play-tray");
  if (!tray || !el) return { x: [-18, 18], y: [-14, 14] };
  const t = tray.getBoundingClientRect();
  const b = el.getBoundingClientRect();
  return {
    x: [t.left + inset - b.left + poseX, t.right - inset - b.right + poseX],
    y: [t.top + inset - b.top + poseY, t.bottom - inset - b.bottom + poseY]
  };
}

/** Hover tug + light drag within a grey tray. */
function TrayPiece({
  className = "",
  label,
  children,
  style,
  dragBounds = { x: [-18, 18], y: [-14, 14] },
  /** When true, recompute bounds from the parent `.play-tray` on each drag start. */
  constrainToTray = false,
  dragScale = 0.35,
  tugAmount = { x: 7, y: 5 }
}) {
  const ref = useRef(null);
  const drag = useRef(null);
  const [pose, setPose] = useState({ x: 0, y: 0, tugX: 0, tugY: 0, hovering: false });

  const onPointerDown = (event) => {
    if (event.button != null && event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    const el = ref.current;
    const bounds = constrainToTray
      ? trayDragBounds(el, pose.x, pose.y)
      : dragBounds;
    drag.current = {
      startX: event.clientX,
      startY: event.clientY,
      origX: pose.x,
      origY: pose.y,
      bounds
    };
  };

  const onPointerMove = (event) => {
    if (drag.current) {
      const { bounds, origX, origY, startX, startY } = drag.current;
      const dx = (event.clientX - startX) * dragScale;
      const dy = (event.clientY - startY) * dragScale;
      setPose((prev) => ({
        ...prev,
        x: clamp(origX + dx, bounds.x[0], bounds.x[1]),
        y: clamp(origY + dy, bounds.y[0], bounds.y[1]),
        tugX: 0,
        tugY: 0,
        hovering: true
      }));
      return;
    }

    const el = ref.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const nx = (event.clientX - (box.left + box.width / 2)) / (box.width / 2 || 1);
    const ny = (event.clientY - (box.top + box.height / 2)) / (box.height / 2 || 1);
    setPose((prev) => ({
      ...prev,
      tugX: clamp(nx, -1, 1) * tugAmount.x,
      tugY: clamp(ny, -1, 1) * tugAmount.y,
      hovering: true
    }));
  };

  const endDrag = (event) => {
    if (event?.currentTarget?.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    drag.current = null;
    setPose((prev) => ({ ...prev, tugX: 0, tugY: 0, hovering: false }));
  };

  const onPointerLeave = () => {
    /* Keep active drag alive across tray edges; tug resets when not dragging. */
    if (drag.current) return;
    setPose((prev) => ({ ...prev, tugX: 0, tugY: 0, hovering: false }));
  };

  const onLostPointerCapture = () => {
    drag.current = null;
    setPose((prev) => ({ ...prev, tugX: 0, tugY: 0, hovering: false }));
  };

  return (
    <button
      ref={ref}
      type="button"
      className={`play-tray__piece ${className}${pose.hovering ? " is-tugging" : ""}`}
      aria-label={label}
      style={{
        ...style,
        transform: `translate(${pose.x + pose.tugX}px, ${pose.y + pose.tugY}px) ${
          style?.transform || ""
        }`
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={onLostPointerCapture}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </button>
  );
}

/** Closed sticker only — no open/wireframe swap on Play hover. */
function SwapSticker({
  closedSrc,
  stickerClass,
  label,
  dragBounds,
  constrainToTray,
  dragScale,
  tugAmount
}) {
  return (
    <TrayPiece
      /* Keep sticker modifiers off the button so tray width rules stick. */
      className="play-tray__swap"
      label={label}
      dragBounds={dragBounds}
      constrainToTray={constrainToTray}
      dragScale={dragScale}
      tugAmount={tugAmount}
    >
      <span className={`hero-sticker ${stickerClass}`}>
        <img
          className="hero-sticker__img hero-sticker__img--closed"
          src={closedSrc}
          alt=""
          draggable={false}
        />
      </span>
    </TrayPiece>
  );
}

function FolderTray() {
  return (
    <div className="play-tray__stage play-tray__stage--folder" aria-label="Folder sticker">
      <SwapSticker
        closedSrc={FOLDER_CLOSED}
        stickerClass="hero-sticker--folder"
        label="Blue folder"
        /* Soft tug only — no open image / wireframe */
        tugAmount={{ x: 4, y: 2 }}
        dragBounds={{ x: [-12, 12], y: [-4, 14] }}
      />
    </div>
  );
}

function StampsTray() {
  return (
    <div className="play-tray__stage play-tray__stage--stamps" aria-label="Friends stamps">
      <TrayPiece
        className="play-tray__stamp play-tray__stamp--about"
        label="Friends stamp"
        style={{ transform: "rotate(-6deg)" }}
        constrainToTray
        dragScale={1}
        tugAmount={{ x: 4, y: 3 }}
      >
        <img src={ABOUT_STAMP} alt="" draggable={false} />
      </TrayPiece>
      <TrayPiece
        className="play-tray__stamp play-tray__stamp--prom"
        label="Prom night stamp"
        style={{ transform: "rotate(9deg)" }}
        constrainToTray
        dragScale={1}
        tugAmount={{ x: 4, y: 3 }}
      >
        <img src={PROM_NIGHT} alt="" draggable={false} />
      </TrayPiece>
    </div>
  );
}

function EnvelopeTray() {
  return (
    <div className="play-tray__stage play-tray__stage--envelope" aria-label="Clear envelope">
      <SwapSticker
        closedSrc={ENVELOPE_CLOSED}
        stickerClass="hero-sticker--envelope"
        label="Clear envelope"
        /* Soft tug only — no open/wireframe overlay */
        tugAmount={{ x: 3, y: 1.5 }}
        dragBounds={{ x: [-10, 10], y: [-2, 12] }}
        dragScale={0.45}
      />
    </div>
  );
}

function CarouselTray({ artifact, onOpen }) {
  const [carouselId, setCarouselId] = useState(CAROUSEL_START_ID);

  const openOverlay = () => {
    if (artifact?.opensOverlay && onOpen) onOpen(artifact.id);
  };

  return (
    <div className="play-tray__stage play-tray__stage--carousel" aria-label="Album carousel">
      <PlayPicker
        projects={CAROUSEL_ALBUMS}
        selectedId={carouselId}
        onSelect={setCarouselId}
        onActivate={openOverlay}
        ariaLabel="Album covers"
      />
    </div>
  );
}

/**
 * Same hover as Work `.wdeal-card`: pointer tilt + deeper shadow.
 * No scale, no inset bands, no wireframe — outer size stays identical.
 */
function PosterCard({ src, alt }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [tilting, setTilting] = useState(false);

  const onPointerMove = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilting(true);
    setTilt({
      rx: clamp(-py * 7 * 2, -7, 7),
      ry: clamp(px * 7 * 2, -7, 7)
    });
  };

  const reset = () => {
    setTilting(false);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div className="play-tray__stage play-tray__stage--poster" aria-label={alt}>
      <button
        type="button"
        className={`play-tray__poster-card${tilting ? " is-tilting" : ""}`}
        aria-label={alt}
        style={{
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
        }}
        onPointerMove={onPointerMove}
        onPointerLeave={reset}
        onPointerCancel={reset}
      >
        <span className="play-tray__poster-media">
          <span className="play-tray__poster-visual">
            <img src={src} alt="" draggable={false} />
          </span>
        </span>
      </button>
    </div>
  );
}

/**
 * Poster-tray video: plays automatically on loop.
 * Hover matches Work `.wdeal-card`: pointer tilt + deeper shadow, no scale.
 */
function PosterVideoCard({ artifact, onOpen }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [tilting, setTilting] = useState(false);

  useEffect(() => {
    setFailed(false);
    setPlaying(false);
  }, [artifact.thumbnailVideo]);

  useEffect(() => {
    if (!artifact.thumbnailVideo || failed) return undefined;
    const video = videoRef.current;
    if (!video) return undefined;

    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tryPlay = () => {
      if (reduced) {
        video.pause();
        setPlaying(false);
        return;
      }
      video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    };

    video.addEventListener("loadeddata", tryPlay);
    video.addEventListener("canplay", tryPlay);
    video.addEventListener("playing", () => setPlaying(true));
    if (video.readyState >= 2) tryPlay();

    return () => {
      video.removeEventListener("loadeddata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
    };
  }, [artifact.thumbnailVideo, failed]);

  const onPointerMove = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilting(true);
    setTilt({
      rx: clamp(-py * 7 * 2, -7, 7),
      ry: clamp(px * 7 * 2, -7, 7)
    });
  };

  const reset = () => {
    setTilting(false);
    setTilt({ rx: 0, ry: 0 });
  };

  const open = () => {
    if (artifact.opensOverlay && onOpen) onOpen(artifact.id);
  };

  return (
    <div
      className="play-tray__stage play-tray__stage--poster"
      aria-label={artifact.title}
    >
      <button
        type="button"
        className={`play-tray__poster-card play-tray__poster-card--video${
          tilting ? " is-tilting" : ""
        }${playing && !failed ? " is-playing" : ""}`}
        aria-label={`Open ${artifact.title}`}
        aria-haspopup={artifact.opensOverlay ? "dialog" : undefined}
        style={{
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
        }}
        onPointerEnter={() => setTilting(true)}
        onPointerMove={onPointerMove}
        onPointerLeave={reset}
        onPointerCancel={reset}
        onClick={open}
      >
        <span className="play-tray__poster-media">
          <span className="play-tray__poster-visual">
            {artifact.thumbnail ? (
              <img
                className="play-tray__poster-video-still"
                src={artifact.thumbnail}
                alt=""
                draggable={false}
              />
            ) : null}
            {artifact.thumbnailVideo && !failed ? (
              <video
                ref={videoRef}
                className="play-tray__poster-video-media"
                src={artifact.thumbnailVideo}
                poster={artifact.thumbnail || undefined}
                loop
                muted
                autoPlay
                playsInline
                preload="auto"
                aria-hidden="true"
                onError={() => setFailed(true)}
              />
            ) : null}
          </span>
        </span>
      </button>
    </div>
  );
}

/** Grey-tray video: still frame by default, plays on hover; click opens overlay. */
function VideoTray({ artifact, onOpen }) {
  const videoRef = useRef(null);
  const [hovering, setHovering] = useState(false);
  const [failed, setFailed] = useState(false);
  const stillSeconds = Number.isFinite(artifact.thumbnailStart)
    ? artifact.thumbnailStart
    : 0;

  useEffect(() => {
    setFailed(false);
  }, [artifact.thumbnailVideo]);

  useEffect(() => {
    if (!artifact.thumbnailVideo || failed) return undefined;
    const video = videoRef.current;
    if (!video) return undefined;

    video.muted = true;
    video.defaultMuted = true;

    const seekStill = () => {
      if (!Number.isFinite(stillSeconds)) return;
      if (Math.abs(video.currentTime - stillSeconds) > 0.08) {
        video.currentTime = stillSeconds;
      }
    };

    const onReady = () => {
      seekStill();
      if (!hovering || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        video.pause();
      }
    };

    video.addEventListener("loadedmetadata", onReady);
    video.addEventListener("loadeddata", onReady);
    if (video.readyState >= 1) onReady();

    if (hovering && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const play = () => {
        video.play().catch(() => {});
      };
      play();
      video.addEventListener("canplay", play);
      return () => {
        video.removeEventListener("loadedmetadata", onReady);
        video.removeEventListener("loadeddata", onReady);
        video.removeEventListener("canplay", play);
      };
    }

    video.pause();
    seekStill();
    return () => {
      video.removeEventListener("loadedmetadata", onReady);
      video.removeEventListener("loadeddata", onReady);
    };
  }, [artifact.thumbnailVideo, failed, hovering, stillSeconds]);

  const open = () => {
    if (artifact.opensOverlay && onOpen) onOpen(artifact.id);
  };

  return (
    <button
      type="button"
      className={`play-tray__video${hovering ? " is-playing" : ""}`}
      aria-label={`Open ${artifact.title}`}
      aria-haspopup={artifact.opensOverlay ? "dialog" : undefined}
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      onClick={open}
    >
      {artifact.thumbnail ? (
        <img
          className="play-tray__video-still"
          src={artifact.thumbnail}
          alt=""
          draggable={false}
          hidden={hovering && !failed}
        />
      ) : null}
      {artifact.thumbnailVideo && !failed ? (
        <video
          ref={videoRef}
          className="play-tray__video-media"
                src={artifact.thumbnailVideo}
                poster={artifact.thumbnail || undefined}
                loop
                muted
                autoPlay
                playsInline
                preload="auto"
                aria-hidden="true"
                onError={() => setFailed(true)}
        />
      ) : null}
    </button>
  );
}

/** Same hover as Work `.wdeal-card`: pointer tilt + deeper shadow. */
function ShirtPhoto({ src }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [tilting, setTilting] = useState(false);

  const onPointerMove = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilting(true);
    setTilt({
      rx: clamp(-py * 7 * 2, -7, 7),
      ry: clamp(px * 7 * 2, -7, 7)
    });
  };

  const reset = () => {
    setTilting(false);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <button
      type="button"
      className={`play-tray__shirt-card${tilting ? " is-tilting" : ""}`}
      aria-label="Nude Project shirt"
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
      }}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <img className="play-tray__shirt" src={src} alt="" draggable={false} />
    </button>
  );
}

/** Remaining shirts side by side: spec box, overlapping ovals. */
function ShirtRowTray() {
  return (
    <div className="play-tray__stage play-tray__stage--shirt" aria-label="Nude Project shirts">
      {SHIRT_PHOTOS.map((src) => (
        <ShirtPhoto key={src} src={src} />
      ))}
    </div>
  );
}

function SketchbookTray({ artifact, onOpen }) {
  const open = () => {
    if (onOpen) onOpen(artifact.id);
  };

  return (
    <button
      type="button"
      className="play-tray__sketchbook"
      aria-label={`Open ${artifact.title}`}
      aria-haspopup="dialog"
      onClick={open}
    >
      <span className="play-tray__sketchbook-spread">
        <img src={SKETCH_LEFT} alt="" draggable={false} />
        <img src={SKETCH_RIGHT} alt="" draggable={false} />
      </span>
    </button>
  );
}

export default function PlayTrayCell({ artifact, onOpen }) {
  const tray = artifact.tray;

  let body = null;
  if (tray === "video") body = <VideoTray artifact={artifact} onOpen={onOpen} />;
  else if (tray === "folder") body = <FolderTray />;
  else if (tray === "stamps") body = <StampsTray />;
  else if (tray === "envelope") body = <EnvelopeTray />;
  else if (tray === "carousel") body = <CarouselTray artifact={artifact} onOpen={onOpen} />;
  else if (tray === "poster") {
    body = <PosterCard src={artifact.posterSrc} alt={artifact.posterAlt || artifact.title} />;
  } else if (tray === "poster-video") {
    body = <PosterVideoCard artifact={artifact} onOpen={onOpen} />;
  } else if (tray === "sketchbook") {
    body = <SketchbookTray artifact={artifact} onOpen={onOpen} />;
  } else if (tray === "shirt") {
    body = <ShirtRowTray />;
  }

  return (
    <div
      className={`play-tray play-tray--${tray || "default"}`}
      role="group"
      aria-label={artifact.title}
    >
      {body}
    </div>
  );
}
