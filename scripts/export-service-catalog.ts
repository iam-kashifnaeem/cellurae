// Regenerates the AI guide's catalog copy: bun scripts/export-service-catalog.ts
import { writeFileSync } from "fs";
import { serviceCategories } from "../src/data/serviceCatalog";
export const exportCatalog = () => serviceCategories.map(c => ({ category: c.name, page: c.path, services: c.services.map(s => ({ id: s.id, name: s.name, summary: s.summary, page: s.pageUrl, activationSlug: s.activationSlug, keywords: s.keywords })) }));
if (import.meta.main) writeFileSync("supabase/functions/_shared/serviceCatalog.json", JSON.stringify(exportCatalog(), null, 1) + "\n");
