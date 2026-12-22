import { assetUrl } from "../../utils/assetUrl.js";

/** Three individual posters — each gets its own grey tray. */
export const POSTER_FRAMES = [
  {
    src: assetUrl("/play/posters/poster-do-nothing.jpg"),
    alt: "Do Nothing and Win"
  },
  {
    src: assetUrl("/play/posters/poster-messes-of-motion.jpg") + "?v=1",
    alt: "Messes of Motion",
    tall: true
  },
  {
    src: assetUrl("/play/posters/poster-flower-market.jpg"),
    alt: "Flower Market"
  }
];
