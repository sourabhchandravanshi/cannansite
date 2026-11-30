export const projectSchema = {
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    { name: "title", title: "Project Title", type: "string" },
    {
      name: "category",
      title: "Primary Category",
      type: "string",
      options: {
        list: [
          "Residential",
          "Architectural Homes",
          "Renovations",
          "Commercial",
          "Plumbing",
          "Drainage",
          "Excavation",
        ],
      },
    },
    {
      name: "tags",
      title: "Category Tags",
      type: "array",
      of: [{ type: "string" }],
    },
    { name: "location", title: "Location / Suburb", type: "string" },
    { name: "description", title: "Short Description", type: "text" },
    { name: "image", title: "Project Image URL or Asset", type: "string" },
    { name: "imageAlt", title: "Image Alt Text", type: "string" },
    {
      name: "isIllustrative",
      title: "Illustrative Imagery (Not a documented client project)",
      type: "boolean",
      initialValue: false,
    },
  ],
};
