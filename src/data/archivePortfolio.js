import { portfolioData } from "./portfolio";
import { projectStudies } from "./projectStudies";
const notes = {
  1: [
    "React interfaces",
    "Build-time prerendering",
    "Brotli / Nginx / Cloud Run",
  ],
  9: ["Execution contexts", "Memory simulations", "Topic micro-frontends"],
  10: [
    "Algorithm operations",
    "Visual memory models",
    "Step-by-step execution",
  ],
  11: [
    "Semantic retrieval",
    "Durable background jobs",
    "WeasyPrint document output",
  ],
  2: ["Role-based access", "Live task coordination", "Versioned shared files"],
  3: ["Document extraction", "Semantic matching", "React / FastAPI workflow"],
  6: ["Product browsing", "Client-side state", "Responsive checkout"],
  7: ["Customer & admin", "Meal subscriptions", "QR attendance"],
  8: ["College information", "Administrative uploads", "Deployment & hosting"],
};
export const archiveProjects = [1, 9, 7, 11, 10, 2, 3, 6, 8].map(
  (id, index) => ({
    ...projectStudies[id],
    index: index + 1,
    notes: notes[id],
    href: `/works/${projectStudies[id].slug}`,
  }),
);
export const archiveIdentity = {
  ...portfolioData.personal,
  role: "Full-stack & AI engineer",
  portrait: `${import.meta.env.BASE_URL}profile.jpg`,
  art: `${import.meta.env.BASE_URL}assets/archive/gb-sculpture-v7.webp`,
};
export const archiveCareer = [1, 5, 3, 4, 2].map((id) =>
  portfolioData.experience.find((job) => job.id === id),
);
export const archiveEducation = portfolioData.education;
