export const siteSettingsSchema = {
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    { name: "businessName", title: "Business Name", type: "string" },
    { name: "legalEntity", title: "Legal Entity", type: "string" },
    { name: "tagline", title: "Tagline", type: "text" },
    {
      name: "serviceRegions",
      title: "Service Regions",
      type: "array",
      of: [{ type: "string" }],
    },
    { name: "instagramUrl", title: "Instagram URL", type: "url" },
    { name: "instagramHandle", title: "Instagram Handle", type: "string" },
    { name: "contactEmail", title: "Verified Contact Email", type: "string" },
    { name: "contactPhone", title: "Verified Contact Phone", type: "string" },
    { name: "streetAddress", title: "Verified Street Address", type: "string" },
  ],
};
