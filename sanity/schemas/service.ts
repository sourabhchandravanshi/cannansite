export const serviceSchema = {
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    { name: "number", title: "Order Number (e.g. 01)", type: "string" },
    { name: "title", title: "Service Title", type: "string" },
    { name: "shortTitle", title: "Short Title", type: "string" },
    { name: "slug", title: "Slug", type: "string" },
    { name: "summary", title: "Summary", type: "text" },
    {
      name: "description",
      title: "Detailed Paragraphs",
      type: "array",
      of: [{ type: "text" }],
    },
    {
      name: "scopeItems",
      title: "Scope Bullet Points",
      type: "array",
      of: [{ type: "string" }],
    },
    { name: "image", title: "Image URL or Asset", type: "string" },
    { name: "imageAlt", title: "Image Alt Text", type: "string" },
  ],
};
