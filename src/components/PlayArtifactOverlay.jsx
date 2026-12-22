import { useEffect, useRef, useState } from "react";
import {
  CAROUSEL_ALBUMS,
  CAROUSEL_START_ID,
  getCarouselAlbum
} from "../data/play/carousel-albums.js";
import { getPlayArtifact } from "../data/playArtifacts.js";
import { PlayPicker } from "./PlayStage.jsx";
import PosterArtifactViewer from "./PosterArtifactViewer.jsx";
import StickerPlayground from "./StickerPlayground.jsx";

const ALBUM_THEME_KEY = "play-album-theme";
const SKETCH_THEME_KEY = "play-sketchbook-theme";

function readTheme(storageKey, queryKey) {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get(queryKey);
    if (fromQuery === "dark" || fromQuery === "light") return fromQuery;
    const stored = sessionStorage.getItem(storageKey);
    if (stored === "dark" || stored === "light") return stored;
  } catch {
    /* ignore */
  }
  return "light";
}

function withThemeParam(src, theme) {
  if (!src) return src;
  try {
    const url = new URL(src, window.location.href);
    url.searchParams.set("theme", theme);
    if (/^https?:\/\//i.test(src)) return url.toString();
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    const hashIdx = src.indexOf("#");
    const hash = hashIdx >= 0 ? src.slice(hashIdx) : "";
    const base = hashIdx >= 0 ? src.slice(0, hashIdx) : src;
    const cleaned = base.replace(/([?&])theme=[^&]*&?/, "$1").replace(/[?&]$/, "");
    const sep = cleaned.includes("?") ? "&" : "?";
    return `${cleaned}${sep}theme=${encodeURIComponent(theme)}${hash}`;
  }
}

export default function PlayArtifactOverlay({
  artifactId,
  onClose,
  initialCarouselId
}) {
  const artifact = getPlayArtifact(artifactId);
  const videoRef = useRef(null);
  const closeTimer = useRef(0);
  const [closing, setClosing] = useState(false);
  const [carouselId, setCarouselId] = useState(() => {
    if (initialCarouselId && getCarouselAlbum(initialCarouselId)) {
      return initialCarouselId;
    }
    return CAROUSEL_START_ID;
  });
  /* Play is dark-only — no light theme toggle. */
  const albumTheme = "dark";
  const sketchTheme = "light";

  const closingRef = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const requestClose = () => {
    if (closingRef.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      onCloseRef.current();
      return;
    }
    closingRef.current = true;
    setClosing(true);
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => onCloseRef.current(), 440);
  };

  useEffect(() => {
    if (!artifact) return undefined;

    document.title = `${artifact.title} | Anita Yan`;

    const onKey = (event) => {
      if (event.key !== "Escape" || closingRef.current) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        onCloseRef.current();
        return;
      }
      closingRef.current = true;
      setClosing(true);
      window.clearTimeout(closeTimer.current);
      closeTimer.current = window.setTimeout(() => onCloseRef.current(), 440);
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(closeTimer.current);
      document.body.style.overflow = "";
      document.title = "Anita Yan";
    };
  }, [artifact]);

  useEffect(() => {
    if (initialCarouselId && getCarouselAlbum(initialCarouselId)) {
      setCarouselId(initialCarouselId);
    }
  }, [initialCarouselId]);

  useEffect(() => {
    if (artifact?.kind !== "video" || !artifact.video) return undefined;
    const video = videoRef.current;
    if (!video) return undefined;

    // Autoplay policies require muted; controls let her unmute.
    video.muted = true;
    video.defaultMuted = true;
    const tryPlay = () => {
      video.play().catch(() => {});
    };
    tryPlay();
    video.addEventListener("loadeddata", tryPlay);
    video.addEventListener("canplay", tryPlay);
    return () => {
      video.removeEventListener("loadeddata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
    };
  }, [artifact?.kind, artifact?.video]);

  if (!artifact) return null;

  const stickerProject = {
    id: "sticker-collection",
    title: "Sticker sheet",
    headline: "Sticker sheet"
  };

  const showChromeLabel = !artifact.hideChromeLabel && Boolean(artifact.title);
  const isCarousel = artifact.kind === "carousel" || artifact.tray === "carousel";
  const isSketchbook =
    artifact.kind === "iframe" || artifact.tray === "sketchbook" || Boolean(artifact.iframeSrc);
  const isDark = true;

  const iframeSrc =
    isSketchbook && artifact.iframeSrc
      ? withThemeParam(artifact.iframeSrc, sketchTheme)
      : null;

  return (
    <div
      className={["play-artifact-overlay", closing && "is-closing"].filter(Boolean).join(" ")}
      role="dialog"
      aria-modal="true"
      aria-label={artifact.title}
    >
      <button
        type="button"
        className="play-artifact-overlay__backdrop"
        onClick={requestClose}
        aria-label="Close"
      />
      <div
        className={[
          "play-artifact-overlay__sheet",
          `play-artifact-overlay__sheet--${
            isSketchbook
              ? "iframe"
              : artifact.video
                ? "video"
                : isCarousel
                  ? "carousel"
                  : artifact.kind
          }`,
          isDark && "is-dark"
        ]
          .filter(Boolean)
          .join(" ")}
        data-album-theme={isCarousel ? albumTheme : undefined}
        data-sketch-theme={isSketchbook ? sketchTheme : undefined}
      >
        <div
          className={[
            "play-artifact-overlay__chrome",
            !showChromeLabel && "play-artifact-overlay__chrome--label-hidden"
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <span className="play-artifact-overlay__theme-host" aria-hidden="true" />
          {showChromeLabel ? (
            <span className="play-artifact-overlay__label">{artifact.title}</span>
          ) : (
            <span className="play-artifact-overlay__label-spacer" aria-hidden="true" />
          )}
          <span className="play-artifact-overlay__close-host">
            <button
              type="button"
              className="play-artifact-overlay__close"
              onClick={requestClose}
              aria-label="Close"
              data-cursor-morph=""
            >
              <span aria-hidden="true">×</span>
            </button>
          </span>
        </div>
        <div className="play-artifact-overlay__body">
          {isCarousel ? (
            <PlayPicker
              projects={CAROUSEL_ALBUMS}
              selectedId={carouselId}
              onSelect={setCarouselId}
              ariaLabel="Album covers"
            />
          ) : null}
          {artifact.kind === "stickers" ? (
            <div className="play-artifact-overlay__stickers-pad">
              <StickerPlayground project={stickerProject} demoOnly />
            </div>
          ) : null}
          {artifact.kind === "posters" ? <PosterArtifactViewer /> : null}
          {artifact.video && !isSketchbook ? (
            <div className="play-artifact-overlay__video-pad">
              <video
                key={artifact.video}
                ref={videoRef}
                className="play-artifact-overlay__video"
                src={artifact.video}
                controls
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label={artifact.title}
              />
            </div>
          ) : null}
          {isSketchbook && iframeSrc ? (
            <div className="play-artifact-overlay__iframe-pad">
              <iframe
                key={iframeSrc}
                className="play-artifact-overlay__iframe"
                src={iframeSrc}
                title={artifact.title}
                loading="eager"
                referrerPolicy="no-referrer"
              />
            </div>
          ) : null}
          {artifact.kind === "placeholder" ? (
            <div className="play-artifact-overlay__placeholder" aria-hidden="true">
              <div className="play-artifact-overlay__placeholder-page" />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
