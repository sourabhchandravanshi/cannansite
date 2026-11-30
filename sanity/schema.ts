import { projectSchema } from "./schemas/project";
import { serviceSchema } from "./schemas/service";
import { siteSettingsSchema } from "./schemas/siteSettings";

export const schemaTypes = [siteSettingsSchema, serviceSchema, projectSchema];
