import { useEffect, useRef, useState } from "react";
import { hapticTick, pulseHapticClass } from "../utils/haptics.js";
import PlayTrayCell from "./PlayTrayCell.jsx";

const MAX_TILT = 5;
const SLIDE_MS = 380;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function ArtifactThumbMedia({ artifact, isHovered }) {
  const slides = artifact.thumbnailSlides?.length ? artifact.thumbnailSlides : null;
  const videoRef = useRef(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const stillSeconds = Number.isFinite(artifact.thumbnailStart)
    ? artifact.thumbnailStart
    : 0;

  useEffect(() => {
    setVideoFailed(false);
  }, [artifact.thumbnailVideo]);

  useEffect(() => {
    if (!artifact.thumbnailVideo || videoFailed) return undefined;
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
      if (!isHovered || prefersReducedMotion()) {
        video.pause();
      }
    };

    video.addEventListener("loadedmetadata", onReady);
    video.addEventListener("loadeddata", onReady);
    if (video.readyState >= 1) onReady();

    if (isHovered && !prefersReducedMotion()) {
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
  }, [artifact.thumbnailVideo, videoFailed, isHovered, stillSeconds]);

  useEffect(() => {
    if (!slides) {
      setSlideIndex(0);
      return undefined;
    }

    if (!isHovered || prefersReducedMotion()) {
      setSlideIndex(0);
      return undefined;
    }

    let intervalId;
    const startId = window.setTimeout(() => {
      setSlideIndex(1 % slides.length);
      intervalId = window.setInterval(() => {
        setSlideIndex((current) => (current + 1) % slides.length);
      }, SLIDE_MS);
    }, 50);

    return () => {
      window.clearTimeout(startId);
      window.clearInterval(intervalId);
    };
  }, [slides, isHovered]);

  if (artifact.thumbnailVideo && !videoFailed) {
    return (
      <video
        ref={videoRef}
        className="play-artifact__video"
        src={artifact.thumbnailVideo}
        poster={artifact.thumbnail || undefined}
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        onError={() => setVideoFailed(true)}
      />
    );
  }

  if (slides) {
    return (
      <span className="play-artifact__slides" aria-hidden="true">
        {slides.map((src, index) => (
          <img
            key={src}
            className={[
              "play-artifact__slide",
              index === slideIndex && "is-active"
            ]
              .filter(Boolean)
              .join(" ")}
            src={src}
            alt=""
            draggable={false}
          />
        ))}
      </span>
    );
  }

  if (artifact.thumbnail) {
    return (
      <img
        className="play-artifact__img"
        src={artifact.thumbnail}
        alt=""
        draggable={false}
      />
    );
  }

  return <span className="play-artifact__placeholder" aria-hidden="true" />;
}

function ArtifactThumb({ artifact, onOpen }) {
  const buttonRef = useRef(null);
  const wrapRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovering: false });

  const resetTilt = () => setTilt({ rx: 0, ry: 0, hovering: false });

  const onPointerMove = (event) => {
    const el = wrapRef.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setTilt((prev) => (prev.hovering ? prev : { rx: 0, ry: 0, hovering: true }));
      return;
    }

    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Math.max(-MAX_TILT, Math.min(MAX_TILT, -py * MAX_TILT * 2)),
      ry: Math.max(-MAX_TILT, Math.min(MAX_TILT, px * MAX_TILT * 2)),
      hovering: true
    });
  };

  const open = () => {
    const vibrated = hapticTick(10);
    if (!vibrated) pulseHapticClass(buttonRef.current);
    onOpen(artifact.id);
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      className={`play-artifact play-artifact--${artifact.size} play-artifact--${artifact.kind}${
        tilt.hovering ? " is-tilting" : ""
      }`}
      onClick={open}
      onPointerEnter={() => setTilt((prev) => ({ ...prev, hovering: true }))}
      onPointerMove={onPointerMove}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
      aria-label={`Open ${artifact.title}`}
      aria-haspopup="dialog"
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${
          tilt.hovering ? 1.03 : 1
        })`
      }}
    >
      <span ref={wrapRef} className="play-artifact__lift">
        <ArtifactThumbMedia artifact={artifact} isHovered={tilt.hovering} />
      </span>
    </button>
  );
}

export default function PlayArtifactsGrid({ artifacts, onOpen }) {
  return (
    <div className="play-artifacts" role="list" aria-label="Play artifacts">
      {artifacts.map((artifact) => (
        <div
          key={artifact.id}
          className={`play-artifacts__cell play-artifacts__cell--${artifact.size}${
            artifact.kind === "tray" ? ` play-artifacts__cell--tray play-artifacts__cell--tray-${artifact.tray}` : ""
          }${artifact.posterTall ? " play-artifacts__cell--poster-tall" : ""}${
            artifact.shareShirtRow ? " play-artifacts__cell--share-shirt-row" : ""
          }`}
          role="listitem"
        >
          {artifact.kind === "tray" ? (
            <PlayTrayCell artifact={artifact} onOpen={onOpen} />
          ) : (
            <ArtifactThumb artifact={artifact} onOpen={onOpen} />
          )}
        </div>
      ))}
    </div>
  );
}
