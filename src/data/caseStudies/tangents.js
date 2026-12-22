import { assetUrl } from "../../utils/assetUrl.js";

/*
 * Tangents — personal essay + demo showcase.
 * Chapters: How it all started / Introducing Tangents.
 */

const THUMB_HERO = assetUrl("/thumbnails/tangents/09-companion-on-black.mp4") + "#t=11,18";
const LUPI_CREATIVE_PROCESS = assetUrl(
  "/case-studies/tangents/Lupi_1_creative_process_cropped.mp4"
);
const LUPI_AI_LOOP = assetUrl("/case-studies/tangents/Lupi_4_AI_loop.mp4");
const SCROLLING_DEMO = assetUrl(
  "/case-studies/tangents/start-tangent-and-scrolling-edited.mp4"
);
const SOLUTION_DEMO = assetUrl("/case-studies/tangents/SolutionDesktopdemo.mov");
const TAKE_IT_WITH_YOU_DEMO = assetUrl(
  "/case-studies/tangents/take-it-with-you.mov"
);
const CREDITS_WORDMARK = assetUrl("/case-studies/tangents/credits-wordmark.png");
const WEEKEND_CHECK = assetUrl("/case-studies/tangents/weekend/01-check.jpg");
const WEEKEND_TEES = assetUrl("/case-studies/tangents/weekend/02-tees.png");

export const TANGENTS_CASE_STUDY = {
  id: "tangents",
  template: "v2",
  layout: "essay",
  title: "Tangents",

  /* Same asset + crop as the Work card thumb (1024/474 cover), not full-bleed. */
  heroVideo: THUMB_HERO,
  heroAspectRatio: "1024 / 474",
  heroFlat: true,
  heroBorderless: true,
  heroFit: "cover",

  /* Title sits under the hero; story lives in the personal chapters. */
  intro: [
    "First-place UX Club design-a-thon project, a node-based tool that captures the complexity of creative workflows"
  ],

  detailsVariant: "compact",
  details: [
    { label: "role", value: "Product Designer" },
    {
      label: "context",
      value: "UX Club @ NYU design-a-thon · “the journey” · 1st Place"
    },
    { label: "team", value: "Anita Yan, Angela Lau, Jessica Lu" },
    { label: "skills", value: "Product design, prototyping, interaction" }
  ],

  sections: [
    {
      id: "how-it-all-started",
      title: "How it all started",
      blocks: [
        {
          text: "UX Club @ NYU’s design-a-thon was about “the journey”. We instinctively thought of the creative process, the part of design most at stake of flattening as AI becomes prevalent. AI can be part of the making, but the most human part shouldn’t be siloed."
        },
        {
          text: "Coincidentally, we read Giorgia Lupi’s “in defense of the detour”. That became the foundation for Tangents."
        },
        {
          layout: "mediaSlot",
          video: LUPI_CREATIVE_PROCESS,
          alt: "Giorgia Lupi’s creative process diagram",
          fit: "contain",
          aspectRatio: "1440 / 868"
        },
        {
          layout: "mediaSlot",
          video: LUPI_AI_LOOP,
          alt: "Giorgia Lupi’s AI loop diagram",
          fit: "contain",
          aspectRatio: "2880 / 1080",
          /* One credit after both Lupi clips. */
          caption: "Giorgia Lupi, Pentagram"
        },
        {
          callout: {
            emoji: "🧩",
            label: "Problem",
            text: "Creative tools flatten the process into linear paths. Detours worth keeping get lost, and documenting as you make becomes extra labor."
          }
        },
        {
          text: "What would a tool look like that celebrated the mess instead? That question guided Tangents. It tracks your progress as you make: the references you save, the paths you take, and the detours you would otherwise lose."
        },
        {
          text: "We presented to judges from OpenAI, Google, Uber, and more, and won 1st Place. Big thank you to UXC@NYU!"
        }
      ]
    },
    {
      id: "introducing-tangents",
      title: "Introducing Tangents",
      blocks: [
        {
          heading: "Play start a tangent",
          layout: "mediaSlot",
          video: SCROLLING_DEMO,
          aspectRatio: "16 / 9",
          note: "Passivity mattered. We didn’t want documenting the process to become extra labor, so Tangents lives as a browser extension, not only a standalone app. It leans on Granola and Cluely style passivity: capture while you stay in flow, and nudge when you need it."
        },
        {
          heading: "Play desktop solution",
          text: "We landed on a node-based map, inspired by FloraAI and FigJam, that captures the shape of thinking.",
          layout: "mediaSlot",
          video: SOLUTION_DEMO,
          aspectRatio: "16 / 9"
        },
        {
          text: "MCPs, bibliography, and share turned Tangents into a liaison between inspiration and actually creating."
        },
        {
          heading: "Take it with you",
          layout: "mediaSlot",
          video: TAKE_IT_WITH_YOU_DEMO,
          /* Native ~16:10 — opaque dotted canvas fills the grey rounded mat (no letterbox). */
          aspectRatio: "1286 / 826",
          fit: "cover",
          /* Bias left so the connecting card + arrow stay in frame if cover crops. */
          objectPosition: "left center",
          note: "We also knew we didn’t want the graphs to just sit there. We wanted them to shape what comes after ideating: documentation, MCPs for creative technologists, a way to share your thinking with AI that matches your mental model, and describing your process so the AI understands what you’re referring to."
        },
        {
          heading: "Credits",
          layout: "mediaSlot",
          src: CREDITS_WORDMARK,
          alt: "Tangents wordmark with riso scribbles",
          fit: "contain",
          aspectRatio: "1174 / 664"
        },
        {
          text: "I also led visual design, inspired by riso and scribbles: the things that show process. Typeface by Angela. Jessica built the first node-based maps; I refined them and connected them to the browser extension."
        },
        {
          heading: "From the weekend",
          layout: "photoCollage",
          collageClass: "about-collage--weekend",
          ariaLabel: "Photos from the Tangents design-a-thon weekend",
          images: [
            {
              id: "weekend-check",
              src: WEEKEND_CHECK,
              alt: "Anita, Angela, and Jessica holding the Tangents 1st Place Designathon check"
            },
            {
              id: "weekend-tees",
              src: WEEKEND_TEES,
              alt: "Two teammates holding Building Crew event t-shirts"
            }
          ]
        },
        {
          layout: "learnings",
          items: [
            {
              lead: "Thank you, UX Club,",
              text: "and everyone who showed up and made such a fun event happen. And for the design resources you share in an industry that can feel overwhelming."
            },
            {
              lead: "Thank you to my teammates.",
              text: "You made a stressful weekend occasionally very fun."
            },
            {
              lead: "I learned a lot",
              text: "about working under pressure, thinking about the whole product for once, and creating without limits besides time."
            }
          ]
        }
      ]
    }
  ]
};
