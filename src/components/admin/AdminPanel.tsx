"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Check,
  ExternalLink,
  FileJson,
  Loader2,
  Lock,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import type { Experience, Project, SkillCategory } from "@/lib/data";

type Content = {
  projects: Project[];
  skillCategories: SkillCategory[];
  experiences: Experience[];
};

type Tab = "projects" | "skills" | "experiences";

const emptyProject = (): Project => ({
  slug: `nouveau-projet-${Date.now()}`,
  preview: "/previews/immoplus-bz.svg",
  title: "Nouveau projet",
  subtitle: "Sous-titre",
  year: "2026",
  category: "Web",
  status: "En ligne",
  summary: "Courte description affichée sur la carte.",
  description: "Description détaillée.",
  challenge: "Le défi du projet.",
  approach: "L'approche adoptée.",
  features: [],
  stack: [],
  metrics: [],
  links: [],
  accent: "from-violet-600/25 via-fuchsia-500/10 to-transparent",
  glow: "#8b5cf6",
  icon: "code",
  featured: false,
});

const emptyCategory = (): SkillCategory => ({
  title: "Nouvelle catégorie",
  description: "Description de la catégorie.",
  icon: "code",
  color: "violet",
  skills: [],
});

const emptyExperience = (): Experience => ({
  role: "Nouveau poste",
  company: "Entreprise",
  period: "2026",
  description: "Description du poste.",
  achievements: [],
  tags: [],
  icon: "code",
});

const parseLines = (value: string, separator = "|") =>
  value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [first, ...rest] = line.split(separator).map((part) => part.trim());
      return { first, rest };
    });

function toProjectForm(project: Project) {
  return {
    ...project,
    _stack: project.stack.join(", "),
    _metrics: project.metrics.map((m) => `${m.value} | ${m.label}`).join("\n"),
    _features: project.features.map((f) => `${f.title} | ${f.description}`).join("\n"),
    _links: project.links.map((l) => `${l.label} | ${l.href}`).join("\n"),
  };
}

function fromProjectForm(form: ReturnType<typeof toProjectForm>): Project {
  return {
    slug: form.slug.trim() || `projet-${Date.now()}`,
    preview: form.preview || "/previews/immoplus-bz.svg",
    title: form.title,
    subtitle: form.subtitle,
    year: form.year,
    category: form.category,
    status: form.status,
    summary: form.summary,
    description: form.description,
    challenge: form.challenge,
    approach: form.approach,
    features: parseLines(form._features).map(({ first, rest }) => ({ title: first, description: rest.join(" | ") })),
    stack: form._stack
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    metrics: parseLines(form._metrics).map(({ first, rest }) => ({ value: first, label: rest.join(" | ") })),
    links: parseLines(form._links).map(({ first, rest }) => ({ label: first, href: rest.join(" | ") })),
    accent: form.accent || "from-violet-600/25 via-fuchsia-500/10 to-transparent",
    glow: form.glow || "#8b5cf6",
    icon: form.icon || "code",
    featured: Boolean(form.featured),
  };
}

function toCategoryForm(category: SkillCategory) {
  return {
    ...category,
    _skills: category.skills.map((s) => `${s.name} | ${s.level} | ${s.note ?? ""}`).join("\n"),
  };
}

function fromCategoryForm(form: ReturnType<typeof toCategoryForm>): SkillCategory {
  return {
    title: form.title,
    description: form.description,
    icon: form.icon,
    color: form.color,
    skills: parseLines(form._skills).map(({ first, rest }) => ({
      name: first,
      level: Math.min(100, Math.max(0, Number(rest[0]) || 0)),
      note: rest.slice(1).join(" | "),
    })),
  };
}

function toExperienceForm(experience: Experience) {
  return {
    ...experience,
    _achievements: experience.achievements.join("\n"),
    _tags: experience.tags.join(", "),
  };
}

function fromExperienceForm(form: ReturnType<typeof toExperienceForm>): Experience {
  return {
    role: form.role,
    company: form.company,
    period: form.period,
    description: form.description,
    achievements: parseLines(form._achievements).map(({ first, rest }) => [first, ...rest].join(" | ")),
    tags: form._tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean),
    icon: form.icon || "code",
    current: Boolean(form.current),
  };
}

const tabs: { id: Tab; label: string; count: (c: Content) => number }[] = [
  { id: "projects", label: "Projets", count: (c) => c.projects.length },
  { id: "skills", label: "Compétences", count: (c) => c.skillCategories.length },
  { id: "experiences", label: "Expériences", count: (c) => c.experiences.length },
];

export function AdminPanel() {
  const [content, setContent] = useState<Content | null>(null);
  const [password, setPassword] = useState("");
  const [tab, setTab] = useState<Tab>("projects");
  const [draft, setDraft] = useState<Record<string, unknown> | null>(null);
  const [jsonText, setJsonText] = useState("");
  const [showJson, setShowJson] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const response = await fetch("/api/content", { cache: "no-store" });
      const data = (await response.json()) as Content;
      setContent(data);
      setJsonText(JSON.stringify(data, null, 2));
    } catch {
      setError("Impossible de charger le contenu.");
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function save(next: Content) {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json", "x-admin-password": password },
        body: JSON.stringify(next),
      });
      const result = (await response.json()) as { error?: string; ok?: boolean };
      if (!response.ok) throw new Error(result.error ?? "Erreur lors de l'enregistrement.");
      setContent(next);
      setJsonText(JSON.stringify(next, null, 2));
      setMessage("Enregistré ! Le portfolio est à jour.");
      await fetch("/", { cache: "no-store" });
      await fetch("/projets", { cache: "no-store" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue.");
    } finally {
      setBusy(false);
    }
  }

  function edit(item: unknown) {
    if (tab === "projects") setDraft(toProjectForm(item as Project) as unknown as Record<string, unknown>);
    else if (tab === "skills") setDraft(toCategoryForm(item as SkillCategory) as unknown as Record<string, unknown>);
    else setDraft(toExperienceForm(item as Experience) as unknown as Record<string, unknown>);
  }

  function add() {
    if (tab === "projects") edit(emptyProject());
    else if (tab === "skills") edit(emptyCategory());
    else edit(emptyExperience());
  }

  function commitDraft() {
    if (!content || !draft) return;
    const next: Content = { ...content };
    if (tab === "projects") {
      const project = fromProjectForm(draft as unknown as ReturnType<typeof toProjectForm>);
      const index = next.projects.findIndex((p) => p.slug === project.slug);
      if (index >= 0) next.projects[index] = project;
      else next.projects.push(project);
    } else if (tab === "skills") {
      const category = fromCategoryForm(draft as unknown as ReturnType<typeof toCategoryForm>);
      const index = next.skillCategories.findIndex((c) => c.title === category.title);
      if (index >= 0) next.skillCategories[index] = category;
      else next.skillCategories.push(category);
    } else {
      const experience = fromExperienceForm(draft as unknown as ReturnType<typeof toExperienceForm>);
      const index = next.experiences.findIndex((e) => e.role === experience.role && e.company === experience.company);
      if (index >= 0) next.experiences[index] = experience;
      else next.experiences.push(experience);
    }
    setDraft(null);
    void save(next);
  }

  function remove(item: unknown) {
    if (!content) return;
    if (!window.confirm("Supprimer cet élément ? Cette action est définitive.")) return;
    const next: Content = { ...content };
    if (tab === "projects") {
      const project = item as Project;
      next.projects = next.projects.filter((p) => p.slug !== project.slug);
    } else if (tab === "skills") {
      const category = item as SkillCategory;
      next.skillCategories = next.skillCategories.filter((c) => c.title !== category.title);
    } else {
      const experience = item as Experience;
      next.experiences = next.experiences.filter(
        (e) => !(e.role === experience.role && e.company === experience.company),
      );
    }
    void save(next);
  }

  function applyJson() {
    try {
      const parsed = JSON.parse(jsonText) as Content;
      if (!Array.isArray(parsed.projects) || !Array.isArray(parsed.skillCategories) || !Array.isArray(parsed.experiences)) {
        throw new Error("Le JSON doit contenir projects, skillCategories et experiences sous forme de tableaux.");
      }
      void save(parsed);
    } catch (err) {
      setError(err instanceof Error ? err.message : "JSON invalide.");
    }
  }

  const field = (key: string, label: string, opts: { textarea?: boolean; hint?: string; checkbox?: boolean } = {}) => {
    const value = draft?.[key];
    if (opts.checkbox) {
      return (
        <label key={key} className="flex items-center gap-3 text-sm text-slate-300">
          <input
            type="checkbox"
            checked={Boolean(value)}
            onChange={(e) => setDraft((d) => (d ? { ...d, [key]: e.target.checked } : d))}
            className="h-4 w-4 accent-violet-500"
          />
          {label}
        </label>
      );
    }
    return (
      <label key={key} className="block">
        <span className="block text-xs font-medium uppercase tracking-wider text-slate-400">{label}</span>
        {opts.textarea ? (
          <textarea
            rows={3}
            value={String(value ?? "")}
            onChange={(e) => setDraft((d) => (d ? { ...d, [key]: e.target.value } : d))}
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-violet-400/50"
          />
        ) : (
          <input
            value={String(value ?? "")}
            onChange={(e) => setDraft((d) => (d ? { ...d, [key]: e.target.value } : d))}
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-violet-400/50"
          />
        )}
        {opts.hint && <span className="mt-1 block text-[11px] text-slate-500">{opts.hint}</span>}
      </label>
    );
  };

  if (!content) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-violet-400" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="glass rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/10 text-violet-300">
              <Lock className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">Accès administrateur</p>
              <p className="text-xs text-slate-500">Mot de passe requis pour enregistrer</p>
            </div>
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mot de passe admin"
            className="w-full max-w-xs rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-slate-600 outline-none focus:border-violet-400/50 sm:w-64"
          />
        </div>
        {message && (
          <p className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-3 text-sm text-emerald-200">
            <Check className="h-4 w-4" /> {message}
          </p>
        )}
        {error && (
          <p className="mt-4 flex items-center gap-2 rounded-xl border border-rose-400/20 bg-rose-400/[0.06] px-4 py-3 text-sm text-rose-200">
            <AlertTriangle className="h-4 w-4" /> {error}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${
                tab === item.id
                  ? "border-violet-400/40 bg-violet-500/15 text-white"
                  : "border-white/10 text-slate-400 hover:text-white"
              }`}
            >
              {item.label} <span className="ml-1 font-mono text-xs opacity-60">{item.count(content)}</span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => setShowJson((v) => !v)} className="btn-ghost !px-4 !py-2.5 !text-xs">
            <FileJson className="h-4 w-4" /> JSON brut
          </button>
          <button type="button" onClick={add} className="btn-primary !px-5 !py-2.5 !text-xs">
            <Plus className="h-4 w-4" /> Ajouter
          </button>
        </div>
      </div>

      {showJson && (
        <div className="glass rounded-3xl p-6">
          <p className="eyebrow mb-3">data/content.json</p>
          <textarea
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
            rows={18}
            className="w-full rounded-xl border border-white/10 bg-[#05070d] p-4 font-mono text-xs leading-relaxed text-slate-300 outline-none focus:border-violet-400/50"
          />
          <button type="button" onClick={applyJson} disabled={busy} className="btn-primary mt-4 !py-2.5 !text-xs">
            <Save className="h-4 w-4" /> Appliquer le JSON
          </button>
        </div>
      )}

      {!showJson && (
        <div className="grid gap-3">
          {tab === "projects" &&
            content.projects.map((project) => (
              <div key={project.slug} className="glass flex items-center gap-4 rounded-2xl p-4">
                <span
                  className="h-10 w-10 shrink-0 rounded-xl border border-white/10"
                  style={{ background: project.glow, opacity: 0.8 }}
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display font-semibold text-white">{project.title}</p>
                  <p className="truncate font-mono text-[11px] text-slate-500">/projets/{project.slug}</p>
                </div>
                <button type="button" onClick={() => edit(project)} className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white" aria-label="Modifier">
                  <Pencil className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => remove(project)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-500/10 hover:text-rose-300" aria-label="Supprimer">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}

          {tab === "skills" &&
            content.skillCategories.map((category) => (
              <div key={category.title} className="glass flex items-center gap-4 rounded-2xl p-4">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display font-semibold text-white">{category.title}</p>
                  <p className="truncate text-xs text-slate-500">{category.skills.length} compétences</p>
                </div>
                <button type="button" onClick={() => edit(category)} className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white" aria-label="Modifier">
                  <Pencil className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => remove(category)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-500/10 hover:text-rose-300" aria-label="Supprimer">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}

          {tab === "experiences" &&
            content.experiences.map((experience) => (
              <div key={`${experience.role}-${experience.company}`} className="glass flex items-center gap-4 rounded-2xl p-4">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display font-semibold text-white">{experience.role}</p>
                  <p className="truncate text-xs text-slate-500">{experience.company} · {experience.period}</p>
                </div>
                <button type="button" onClick={() => edit(experience)} className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white" aria-label="Modifier">
                  <Pencil className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => remove(experience)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-500/10 hover:text-rose-300" aria-label="Supprimer">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
        </div>
      )}

      <div className="glass rounded-3xl p-6">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-violet-300 hover:text-white">
          <ExternalLink className="h-4 w-4" /> Voir le portfolio
        </Link>
      </div>

      {draft && (
        <div className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm">
          <div className="glass-strong my-8 w-full max-w-3xl rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-white">
                {tab === "projects" ? "Modifier le projet" : tab === "skills" ? "Modifier la catégorie" : "Modifier l'expérience"}
              </h3>
              <button type="button" onClick={() => setDraft(null)} className="rounded-lg p-2 text-slate-400 hover:text-white" aria-label="Fermer">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {tab === "projects" && (
                <>
                  {field("title", "Titre")}
                  {field("slug", "Slug (URL)")}
                  {field("subtitle", "Sous-titre")}
                  {field("category", "Catégorie")}
                  {field("year", "Année")}
                  {field("status", "Statut")}
                  {field("preview", "Aperçu (chemin ou URL)", { hint: "/previews/mon-projet.png" })}
                  {field("icon", "Icône")}
                  {field("glow", "Couleur (hex)", { hint: "#8b5cf6" })}
                  {field("summary", "Résumé", { textarea: true })}
                  {field("description", "Description", { textarea: true })}
                  {field("challenge", "Défi", { textarea: true })}
                  {field("approach", "Approche", { textarea: true })}
                  {field("_stack", "Stack (séparée par des virgules)")}
                  {field("_metrics", "Métriques ( valeur | libellé , une par ligne )", { textarea: true })}
                  {field("_features", "Fonctionnalités ( titre | description , une par ligne )", { textarea: true })}
                  {field("_links", "Liens ( libellé | URL , une par ligne )", { textarea: true })}
                  {field("accent", "Classes Tailwind du dégradé")}
                  {field("featured", "Afficher à la une sur l'accueil", { checkbox: true })}
                </>
              )}
              {tab === "skills" && (
                <>
                  {field("title", "Titre")}
                  {field("description", "Description", { textarea: true })}
                  {field("icon", "Icône")}
                  {field("color", "Couleur (violet, cyan, lime, amber)")}
                  {field("_skills", "Compétences ( nom | niveau | note , une par ligne )", { textarea: true })}
                </>
              )}
              {tab === "experiences" && (
                <>
                  {field("role", "Poste")}
                  {field("company", "Entreprise")}
                  {field("period", "Période")}
                  {field("description", "Description", { textarea: true })}
                  {field("icon", "Icône")}
                  {field("_achievements", "Réalisations (une par ligne)", { textarea: true })}
                  {field("_tags", "Tags (séparés par des virgules)")}
                  {field("current", "En cours", { checkbox: true })}
                </>
              )}
            </div>

            <div className="mt-7 flex justify-end gap-3">
              <button type="button" onClick={() => setDraft(null)} className="btn-ghost !py-2.5 !text-xs">Annuler</button>
              <button type="button" onClick={commitDraft} disabled={busy} className="btn-primary !py-2.5 !text-xs">
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
