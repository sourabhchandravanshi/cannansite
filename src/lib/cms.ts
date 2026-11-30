import {
  detailedServices,
  projectShowcaseItems,
  siteSettings,
} from "./data";
import { ProjectItem, ServiceItem, SiteSettings } from "./types";

const SANITY_PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const SANITY_DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const SANITY_API_VERSION = "2024-10-01";

export function isSanityConfigured(): boolean {
  return Boolean(SANITY_PROJECT_ID && SANITY_DATASET);
}

async function fetchSanityQuery<T>(query: string): Promise<T | null> {
  if (!isSanityConfigured()) {
    return null;
  }

  try {
    const encodedQuery = encodeURIComponent(query);
    const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}?query=${encodedQuery}`;
    const response = await fetch(url, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return null;
    }

    const payload = (await response.json()) as { result?: T };
    return payload.result ?? null;
  } catch {
    return null;
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const cmsSettings = await fetchSanityQuery<SiteSettings>(
    `*[_type == "siteSettings"][0]`
  );
  return cmsSettings ?? siteSettings;
}

export async function getServices(): Promise<ServiceItem[]> {
  const cmsServices = await fetchSanityQuery<ServiceItem[]>(
    `*[_type == "service"] | order(number asc)`
  );
  return cmsServices && cmsServices.length > 0 ? cmsServices : detailedServices;
}

export async function getProjects(): Promise<ProjectItem[]> {
  const cmsProjects = await fetchSanityQuery<ProjectItem[]>(
    `*[_type == "project"] | order(_createdAt desc)`
  );
  return cmsProjects && cmsProjects.length > 0
    ? cmsProjects
    : projectShowcaseItems;
}
