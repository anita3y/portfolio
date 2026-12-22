import { assetUrl } from "../utils/assetUrl.js";

export const WORK_PROJECTS = [
  {
    id: "tangents",
    title: "Tangents",
    headline: "Tangents",
    description: "First-place UX Club design-a-thon project, a node-based tool that captures the complexity of creative workflows",
    company: "UX Club @ NYU",
    status: "1st Place",
    year: "2026",
    tags: ["Design-a-thon", "Product design"],
    href: "#",
    /* Start ~00:11 so companion bar is fully in frame; loop before zoom crop (~18s). */
    thumbnailVideo: assetUrl("/thumbnails/tangents/09-companion-on-pink.mp4") + "?v=clean#t=11,18",
    theme: "tangents",
    badge: "Design-a-thon Winner!"
  },
  {
    id: "ai-workflow",
    title: "Adapting Figma for AI Workflows",
    headline: "Adapting Figma for AI Workflows",
    description: "Semester-long design research project on AI-heavy design workflows and new Figma desktop features",
    company: "NYU Design Research",
    status: "In progress",
    year: "2026",
    tags: ["User research", "Figma desktop", "AI"],
    href: "#",
    thumbnailVideo: assetUrl("/thumbnails/ai-workflow/ai-workflow-cs-stitched.mp4") + "?v=upright",
    theme: "ai-workflow"
  },
  {
    id: "design-for-america",
    title: "Design for America @ NYU Website",
    headline: "Design for America @ NYU Website",
    description: "Website and brand identity for community of 1,000+ students",
    company: "Design for America @ NYU",
    status: "Shipped",
    year: "2026",
    tags: ["Framer", "Content strategy", "Nonprofit"],
    href: "#",
    thumbnailSlides: [
      assetUrl("/thumbnails/dfa/dfa-thumb-frame-1.jpg") + "?v=orig",
      assetUrl("/thumbnails/dfa/dfa-thumb-frame-2.jpg") + "?v=orig",
      assetUrl("/thumbnails/dfa/dfa-thumb-frame-3.jpg") + "?v=orig",
      assetUrl("/thumbnails/dfa/dfa-thumb-frame-4.jpg") + "?v=orig"
    ],
    thumbnailSlideInterval: 450,
    theme: "dfa"
  },
  {
    id: "vanity-beauty",
    title: "Vanity (Coming Soon...)",
    headline: "Vanity (Coming Soon...)",
    description: "Onboarding, logging flows, and creator tools",
    company: "Vanity",
    status: "Coming soon",
    year: "2026",
    tabYear: "2026",
    tags: ["iOS", "Onboarding", "Mobile"],
    href: "#",
    /* Anita 2026-12-17 3:45 clip — full phone framing, no zoom crop. */
    thumbnailVideo: assetUrl("/thumbnails/vanity/anita-recording-palette-blue.mp4") + "?v=palette-blue-2",
    theme: "vanity",
    displayOnly: true
  }
];

export const PLAY_PROJECTS = [
  {
    id: "degreeplanning",
    title: "Degree Planning",
    headline: "Graduation planner",
    company: "Degree Planning",
    status: "Shipped",
    year: "2025",
    tags: ["Web", "Planning", "Interactive"],
    href: "#",
    thumbnailVideo: assetUrl("/thumbnails/degreeplanning-card.mov"),
    cover: assetUrl("/thumbnails/play/degreeplanning.png") + "?v=2",
    theme: "degree"
  },
  {
    id: "anatomy-of-a-memory",
    title: "Anatomy of a Memory",
    headline: "Anatomy of a Memory",
    company: "Personal",
    status: "Concept",
    year: "2026",
    tags: ["Storytelling", "Web Audio", "Interactive"],
    href: "#",
    thumbnail: assetUrl("/thumbnails/anatomy-of-a-memory.jpg"),
    thumbnailVideo: assetUrl("/thumbnails/anatomy-of-a-memory-card.mov"),
    cover: assetUrl("/thumbnails/play/anatomy-of-a-memory.png"),
    theme: "memory"
  },
  {
    id: "my-bookshelf",
    title: "My Bookshelf",
    headline: "Personal media library",
    company: "My Bookshelf",
    status: "Shipped",
    year: "2025",
    tags: ["Web", "Catalog", "Interactive"],
    href: "#",
    thumbnailVideo: assetUrl("/thumbnails/my-bookshelf-card.mov"),
    thumbnailSlides: [
      assetUrl("/thumbnails/bookshelf/steve-lacy.png"),
      assetUrl("/thumbnails/bookshelf/grand-budapest.png")
    ],
    thumbnailSlideInterval: 1200,
    cover: assetUrl("/thumbnails/play/bookshelf.png"),
    theme: "bookshelf"
  },
  {
    id: "femizon-website",
    title: "Femizon Website",
    headline: "Website walkthrough",
    company: "Femizon",
    status: "Shipped",
    year: "2025",
    tags: ["Web", "Motion"],
    href: "#",
    thumbnailVideo: assetUrl("/thumbnails/femizon-website-card.mov"),
    cover: assetUrl("/thumbnails/play/femizon.png") + "?v=3",
    theme: "femizon",
    displayOnly: true
  }
];

export function getNextProject(projects, currentId) {
  const navigable = projects.filter((project) => !project.displayOnly);
  const index = navigable.findIndex((project) => project.id === currentId);
  if (index === -1) return null;
  return navigable[(index + 1) % navigable.length];
}

export function getRelatedProjects(projects, currentId, count = 3) {
  const navigable = projects.filter((project) => !project.displayOnly);
  const index = navigable.findIndex((project) => project.id === currentId);
  if (navigable.length <= 1) return [];

  if (index === -1) return navigable.slice(0, count);

  const related = [];
  for (let offset = 1; offset < navigable.length && related.length < count; offset += 1) {
    related.push(navigable[(index + offset) % navigable.length]);
  }
  return related;
}
