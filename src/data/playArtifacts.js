import { assetUrl } from "../utils/assetUrl.js";
import { POSTER_FRAMES } from "./play/posters.js";

function posterArtifact(frame, index) {
  return {
    id: `tray-poster-${index + 1}`,
    title: frame.alt || `Poster ${index + 1}`,
    kind: "tray",
    tray: "poster",
    size: "md",
    interactive: true,
    posterTall: Boolean(frame.tall),
    posterSrc: frame.src,
    posterAlt: frame.alt || `Poster ${index + 1}`
  };
}

const STOPMOTION_ARTIFACT = {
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
};

const COLLAGE_ARTIFACT = {
  id: "collage",
  title: "Collage",
  kind: "tray",
  tray: "video",
  size: "md",
  interactive: true,
  opensOverlay: true,
  hideChromeLabel: true,
  /* Still = stone-wall collage around 0:21.1 (pause mark). */
  thumbnail: assetUrl("/play/collage/collage-pause-still.png") + "?v=2",
  thumbnailStart: 21.1,
  thumbnailVideo: assetUrl("/play/collage/collage.mov") + "?v=1",
  video: assetUrl("/play/collage/collage.mov") + "?v=1"
};

const FINITE_ARTIFACT = {
  id: "finite",
  title: "Finite",
  kind: "tray",
  tray: "poster-video",
  size: "md",
  interactive: true,
  opensOverlay: true,
  hideChromeLabel: true,
  thumbnail: assetUrl("/play/finite/finite-still.png") + "?v=1",
  thumbnailVideo: assetUrl("/play/finite/finite-demo-part1-zoomed.mov") + "?v=1",
  video: assetUrl("/play/finite/finite-demo-part1-zoomed.mov") + "?v=1"
};

const FLOWER_MARKET = POSTER_FRAMES[2];
const MESSES_OF_MOTION = POSTER_FRAMES[1];
const DO_NOTHING = POSTER_FRAMES[0];

/** Individual Play page entries — video trays + in-place grey trays. */
export const PLAY_ARTIFACTS = [
  STOPMOTION_ARTIFACT,
  /* Flower Market sits in the tray above the finite piece. */
  posterArtifact(FLOWER_MARKET, 2),
  /* Tall poster sits on the right and spans the video row + the poster row. */
  posterArtifact(MESSES_OF_MOTION, 1),
  posterArtifact(DO_NOTHING, 0),
  /* Finite demo takes the slot Flower Market used to occupy. */
  FINITE_ARTIFACT,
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
  /* Growing-up hillside collage shares the bottom row with the shirts. */
  { ...COLLAGE_ARTIFACT, shareShirtRow: true },
  {
    id: "tray-shirt",
    title: "Nude Project shirt",
    kind: "tray",
    tray: "shirt",
    size: "md",
    interactive: true,
    hideChromeLabel: true,
    shareShirtRow: true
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
