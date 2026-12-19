import {
  Award,
  BadgeCheck,
  Bot,
  BrainCircuit,
  Building2,
  CloudCog,
  Code2,
  FileText,
  Github,
  Globe,
  GraduationCap,
  HeartPulse,
  Laptop,
  Languages,
  Layers3,
  Linkedin,
  LibraryBig,
  Mail,
  Presentation,
  School,
  Server,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  globe: Globe,
  mail: Mail,
  code: Code2,
  server: Server,
  brain: BrainCircuit,
  cloud: CloudCog,
  shield: ShieldCheck,
  bot: Bot,
  graduation: GraduationCap,
  laptop: Laptop,
  academy: LibraryBig,
  brief: FileText,
  building: Building2,
  health: HeartPulse,
  school: School,
  award: Award,
  certificate: BadgeCheck,
  languages: Languages,
  layers: Layers3,
  teach: Presentation,
  sparkles: Sparkles,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Component = icons[name] ?? Sparkles;
  return <Component className={className} aria-hidden="true" />;
}

export function getIcon(name: string): LucideIcon {
  return icons[name] ?? Sparkles;
}
