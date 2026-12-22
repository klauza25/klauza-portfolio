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
const JSONBIN_URL = process.env.JSONBIN_URL;
const JSONBIN_KEY = process.env.JSONBIN_KEY;

export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "klauza2027";

function defaults(): SiteContent {
  return {
    projects: defaultProjects,
    skillCategories: defaultSkillCategories,
    experiences: defaultExperiences,
  };
}

function normalize(parsed: Partial<SiteContent>): SiteContent {
  const fallback = defaults();
  return {
    projects: Array.isArray(parsed.projects) ? parsed.projects : fallback.projects,
    skillCategories: Array.isArray(parsed.skillCategories) ? parsed.skillCategories : fallback.skillCategories,
    experiences: Array.isArray(parsed.experiences) ? parsed.experiences : fallback.experiences,
  };
}

async function readLocal(): Promise<SiteContent> {
  try {
    const raw = await fs.readFile(CONTENT_FILE, "utf8");
    return normalize(JSON.parse(raw) as Partial<SiteContent>);
  } catch {
    return defaults();
  }
}

/** Lit le contenu de l'admin : JSONBin si configuré, sinon data/content.json. */
export async function readContent(): Promise<SiteContent> {
  if (JSONBIN_URL && JSONBIN_KEY) {
    try {
      const response = await fetch(JSONBIN_URL, {
        headers: { "X-Master-Key": JSONBIN_KEY, "X-Bin-Meta": "false" },
        cache: "no-store",
      });
      if (!response.ok) throw new Error(`JSONBin lecture HTTP ${response.status}`);
      const body = (await response.json()) as Partial<SiteContent> & { record?: Partial<SiteContent> };
      return normalize(body.record ?? body);
    } catch (error) {
      console.warn("[content] JSONBin indisponible, repli local :", error);
      return readLocal();
    }
  }
  return readLocal();
}

/** Écrit le contenu de l'admin : JSONBin si configuré, sinon data/content.json. */
export async function writeContent(content: SiteContent): Promise<void> {
  if (JSONBIN_URL && JSONBIN_KEY) {
    const response = await fetch(JSONBIN_URL, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "X-Master-Key": JSONBIN_KEY,
      },
      body: JSON.stringify(content),
    });
    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      throw new Error(`JSONBin écriture HTTP ${response.status} ${detail}`.trim());
    }
    return;
  }

  await fs.mkdir(path.dirname(CONTENT_FILE), { recursive: true });
  await fs.writeFile(CONTENT_FILE, JSON.stringify(content, null, 2), "utf8");
}
