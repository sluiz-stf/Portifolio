import type { PublicPortfolioPayload, PublicProject } from "../src/shared/types.js";
import { publicFeaturedProjects } from "./publicProjectsA.js";
import { publicCatalogProjects } from "./publicProjectsB.js";
import { publicCertifications, publicDecisions, publicSettings } from "./publicMeta.js";

export const publicProjects: PublicProject[] = [
  ...publicFeaturedProjects,
  ...publicCatalogProjects,
];

export function getPublicPortfolio(): PublicPortfolioPayload {
  return {
    settings: publicSettings,
    projects: publicProjects,
    decisions: publicDecisions,
    certifications: publicCertifications,
  };
}

export function getPublicProjectBySlug(slug: string): PublicProject | undefined {
  return publicProjects.find((p) => p.slug === slug);
}
