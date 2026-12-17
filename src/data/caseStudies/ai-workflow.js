import { assetUrl } from "../../utils/assetUrl.js";

/*
 * AI Workflow / Figma — story walkthrough (Rachel Chen Figma project pattern).
 * One HMW as the spine, short story beats, labeled demo clips.
 * Keep Anita’s voice: concrete, scannable, no em dashes.
 */

const THUMB_HERO = assetUrl("/thumbnails/ai-workflow/ai-workflow-cs.mp4");
const COMMENT_STACK = assetUrl("/case-studies/ai-workflow/comment-stack.mov");
const REVIEW_DIRECTIONS = assetUrl("/case-studies/ai-workflow/review-directions.mp4");
const CLUSTERS = assetUrl("/case-studies/ai-workflow/clusters-walkthrough.mp4");
const CONTEXT_CHIP = assetUrl("/case-studies/ai-workflow/ai-workflow-context-chip.jpg");

export const AI_WORKFLOW_CASE_STUDY = {
  id: "ai-workflow",
  template: "v2",
  title: "Adapting Figma for AI Workflows (In-Progress)",

  /* Opening video for the case study banner/hero (Work card uses a still thumb). */
  heroVideo: THUMB_HERO,
  heroAspectRatio: "16 / 9",
  heroFlat: true,
  heroBorderless: true,
  heroFit: "cover",

  intro: [
    "A semester of user research into how designers work now that their workflows have become AI-heavy, culminating in a set of Figma desktop features that support the industry's shift in how design work *actually* gets done."
  ],

  /* End card: "just a snapshot" + copy-email button. */
  snapshot: true,

  detailsVariant: "compact",
  details: [
    { label: "role", value: "UX Researcher, Product Designer" },
    { label: "timeline", value: "Sept–Nov 2026" },
    { label: "team", value: "Solo, advised by Akshay Verma" },
    { label: "skills", value: "Interviews, synthesis, product design" }
  ],

  sections: [
    {
      id: "overview",
      title: "overview",
      subsections: [
        {
          id: "findings",
          title: "The problem",
          blocks: [
            {
              heading: "AI made design work faster, but catching up on it got harder.",
              text: "Work that used to live in a shared Figma file now happens in private AI chats, and teammates can't see what changed."
            },
            {
              text: "Across 9 interviews, here's what I found."
            },
            {
              layout: "insightPanels",
              items: [
                { diagram: "reference", caption: "Figma became the **reference**, not the **canvas**." },
                { diagram: "trail", caption: "AI work leaves **no shared trail**." },
                { diagram: "alone", caption: "Everyone **patches it alone**." }
              ]
            },
            {
              text: "This leads us to answer the question:"
            },
            {
              heading:
                "How might we make Figma the place teams review and catch up on AI work?",
              text: "Bring AI output into a shared file, and make what changed easy to see together."
            }
          ]
        },
      ]
    },
    {
      id: "process",
      title: "process",
      subsections: [
        {
          id: "hypothesis",
          title: "Hypothesis",
          blocks: [
            {
              layout: "findings",
              variant: "plain",
              items: [
                { tag: "H1", title: "The tool's job shifts from creation to reference." },
                { tag: "H2", title: "AI-native work creates a new catch-up gap." },
                { tag: "H3", title: "People compensate with personal, informal systems." }
              ]
            },
            {
              heading: "Six interviews, 88 quotes, 21 clusters.",
              text: "I graphed each designer's tools and the path they took through them, then clustered quotes by shared thoughts, attitudes, and concerns.",
              layout: "mediaSlot",
              video: CLUSTERS,
              label: "Walkthrough of the clusters board",
              aspectRatio: "16 / 9",
              note: "Affinity mapping."
            }
          ]
        },
        {
          id: "interactive-chart",
          blocks: [
            {
              heading: "Six designers, six very different workflows.",
              text: "The paths weren't neat. Each person had their own loop between AI tools and Figma.",
              layout: "researchGraph",
              bleed: true,
              note: "Where AI tools and Figma trade places."
            }
          ]
        },
        {
          id: "hypothesis-to-hmw",
          title: "Findings",
          blocks: [
            {
              layout: "findings",
              variant: "plain",
              items: [
                { tag: "F1", title: "Figma is cycled back into, never opened first." },
                { tag: "F2", title: "No shared record of what AI produced, or why." },
                { tag: "F3", title: "Every workaround is built by one person, for one person." }
              ]
            }
          ]
        },
        {
          id: "solution",
          title: "Solution",
          blocks: [
            {
              text: "I explored context chips as a bridge between AI output and the shared file. Chips carry source, prompt, and intent in one compact object so teammates can trace what happened and use it together."
            },
            {
              layout: "mediaSlot",
              src: CONTEXT_CHIP,
              alt: "Context chip concept for AI workflow in Figma",
              aspectRatio: "16 / 10",
              fit: "contain",
              wide: true,
              rounded: true,
              innerRounded: true
            },
            {
              text: "Context chip concept for AI workflow in Figma"
            },
            {
              heading: "In Figma",
              text: "Here’s how that started to look in Figma."
            },
            {
              text: "A floating message from Figma offers a Use stack flow on the gradient. One tap pulls the stack into the file so the team can build from the same starting point."
            },
            {
              layout: "mediaSlot",
              video: COMMENT_STACK,
              aspectRatio: "16 / 10",
              fit: "contain",
              wide: true,
              rounded: true
            },
            {
              text: "Claude drops directions into comments with Start and Play. Zoom into frames, then fullscreen them to choose which direction to take."
            },
            {
              layout: "mediaSlot",
              video: REVIEW_DIRECTIONS,
              aspectRatio: "16 / 10",
              fit: "contain",
              wide: true,
              rounded: true
            }
          ]
        },
        {
          id: "quotes",
          title: "Standout quotes",
          blocks: [
            {
              layout: "quotes",
              variant: "stickies",
              items: [
                { quote: "Figma is now more like a file holder for all the source of truth.", who: "Quinn", role: "Product designer" },
                { quote: "What I'm losing the most is a sense of craft.", who: "Jordan", role: "Lead designer" },
                { quote: "It's so much easier to work on a single big project by yourself.", who: "Jamie", role: "Student designer" },
                { quote: "It's almost happening too fast. None of us have had time to slow down and process and understand where it's headed.", who: "Aiden", role: "UX researcher" },
                { quote: "You or I being able to move things around and make them look good won't be as valuable as us being able to tell a person... what to do and have that done for us.", who: "Sage", role: "AI-native designer" }
              ]
            }
          ]
        },
        {
          id: "key-learnings",
          title: "Key learnings",
          blocks: [
            {
              layout: "learnings",
              items: [
                {
                  lead: "AI is changing workflows faster than we can study them.",
                  text: "Tools shifted within weeks of the interviews. Mid-prototype, Figma Specs and agents viewing landed and I had to adjust."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "after",
      title: "after",
      blocks: [
        {
          heading: "Thanks to everyone who made time for an interview.",
          text: "This complicated AI workflow is a testament to the designers, researchers, and developers who see AI as raising the ceiling. Not just easier progress, but doing more. It's truly both daunting and exciting for the industry to be entering this era."
        }
      ]
    }
  ]
};
