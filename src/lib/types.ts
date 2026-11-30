export type ProjectCategory =
  | "All"
  | "Residential"
  | "Architectural Homes"
  | "Renovations"
  | "Commercial"
  | "Plumbing"
  | "Drainage"
  | "Excavation";

export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string[];
  scopeItems: string[];
  image: string;
  imageAlt: string;
  category: Exclude<ProjectCategory, "All">;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  tags: Exclude<ProjectCategory, "All">[];
  location: string;
  description: string;
  image: string;
  imageAlt: string;
  aspect: "landscape" | "portrait" | "square";
  /**
   * Clearly distinguishes illustrative service photography from verified
   * completed client project photography in the CMS.
   */
  isIllustrative: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteSettings {
  businessName: string;
  legalEntity: string;
  tagline: string;
  serviceRegions: string[];
  instagramUrl: string;
  instagramHandle: string;
  contactEmail?: string;
  contactPhone?: string;
  streetAddress?: string;
}
