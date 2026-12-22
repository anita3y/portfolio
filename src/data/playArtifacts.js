import { assetUrl } from "../utils/assetUrl.js";
import { POSTER_FRAMES } from "./play/posters.js";

/** Individual Play page entries — video trays + in-place grey trays. */
export const PLAY_ARTIFACTS = [
  {
    id: "stopmotion",
    title: "Stopmotion",
    kind: "tray",
    tray: "video",
    size: "md",
    interactive: true,
    opensOverlay: true,
    hideChromeLabel: true,
    /* Still = collage-1-thumb.jpg (WHOOP / pink gloves) — not black. */
    thumbnail: assetUrl("/play/stopmotion/stopmotion-thumb.jpg") + "?v=3",
    thumbnailVideo: assetUrl("/play/stopmotion/stopMotionCollageBlack.mp4") + "?v=1",
    video: assetUrl("/play/stopmotion/stopMotionCollageBlack.mp4") + "?v=1"
  },
  {
    id: "collage",
    title: "Collage",
    kind: "tray",
    tray: "video",
    size: "md",
    interactive: true,
    opensOverlay: true,
    hideChromeLabel: true,
    /* Still = hillside collage around 0:16 (pause mark). */
    thumbnail: assetUrl("/play/collage/collage-pause-still.png") + "?v=1",
    thumbnailStart: 16,
    thumbnailVideo: assetUrl("/play/collage/collage.mov") + "?v=1",
    video: assetUrl("/play/collage/collage.mov") + "?v=1"
  },
  /* Tall poster sits on the right and spans the video row + the poster row. */
  ...[...POSTER_FRAMES]
    .map((frame, index) => ({ frame, index }))
    .sort((a, b) => Number(Boolean(b.frame.tall)) - Number(Boolean(a.frame.tall)))
    .map(({ frame, index }) => ({
      id: `tray-poster-${index + 1}`,
      title: frame.alt || `Poster ${index + 1}`,
      kind: "tray",
      tray: "poster",
      size: "md",
      interactive: true,
      posterTall: Boolean(frame.tall),
      posterSrc: frame.src,
      posterAlt: frame.alt || `Poster ${index + 1}`
    })),
  {
    id: "tray-carousel",
    title: "Album carousel",
    kind: "tray",
    tray: "carousel",
    size: "md",
    interactive: true,
    opensOverlay: true,
    hideChromeLabel: true
  },
  {
    id: "digital-journal",
    title: "Sketchbook",
    kind: "tray",
    tray: "sketchbook",
    size: "md",
    interactive: true,
    opensOverlay: true,
    hideChromeLabel: true,
    iframeSrc: assetUrl("/play/sketchbook/index.html")
  },
  {
    id: "tray-folder",
    title: "Folder",
    kind: "tray",
    tray: "folder",
    size: "md",
    interactive: true
  },
  {
    id: "tray-stamps",
    title: "Friends stamps",
    kind: "tray",
    tray: "stamps",
    size: "md",
    interactive: true
  },
  {
    id: "tray-envelope",
    title: "Envelope",
    kind: "tray",
    tray: "envelope",
    size: "md",
    interactive: true
  },
  {
    id: "tray-shirt",
    title: "Nude Project shirt",
    kind: "tray",
    tray: "shirt",
    size: "md",
    interactive: true,
    hideChromeLabel: true
  }
];

export function getPlayArtifact(id) {
  return PLAY_ARTIFACTS.find((artifact) => artifact.id === id) ?? null;
}

/** Overlay-capable artifacts (video demos + sketchbook iframe). */
export const PLAY_OVERLAY_IDS = new Set(
  PLAY_ARTIFACTS.filter(
    (a) => a.opensOverlay && (a.video || a.iframeSrc || a.kind === "carousel" || a.tray === "carousel")
  ).map((a) => a.id)
);

export const PLAY_ARTIFACT_IDS = new Set(PLAY_ARTIFACTS.map((a) => a.id));
