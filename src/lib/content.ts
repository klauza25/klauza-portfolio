import { promises as fs } from "node:fs";
import path from "node:path";
import {
  experiences as defaultExperiences,
  skillCategories as defaultSkillCategories,
  projects as defaultProjects,
  type Experience,
  type Project,
  type SkillCategory,
} from "./data";

export type SiteContent = {
  projects: Project[];
  skillCategories: SkillCategory[];
  experiences: Experience[];
};

const CONTENT_FILE = path.join(process.cwd(), "data", "content.json");

export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "klauza2026";

/** Lit le JSON de l'admin. S'il n'existe pas encore, retourne le contenu par défaut. */
export async function readContent(): Promise<SiteContent> {
  try {
    const raw = await fs.readFile(CONTENT_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<SiteContent>;
    return {
      projects: Array.isArray(parsed.projects) ? parsed.projects : defaultProjects,
      skillCategories: Array.isArray(parsed.skillCategories) ? parsed.skillCategories : defaultSkillCategories,
      experiences: Array.isArray(parsed.experiences) ? parsed.experiences : defaultExperiences,
    };
  } catch {
    return {
      projects: defaultProjects,
      skillCategories: defaultSkillCategories,
      experiences: defaultExperiences,
    };
  }
}

/** Écrit le JSON de l'admin sur le disque. */
export async function writeContent(content: SiteContent): Promise<void> {
  await fs.mkdir(path.dirname(CONTENT_FILE), { recursive: true });
  await fs.writeFile(CONTENT_FILE, JSON.stringify(content, null, 2), "utf8");
}
