import { Reveal } from "@/components/ui/Reveal";

type SectionHeadingProps = {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({ index, eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <div className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
        {index && <span className="font-mono text-xs text-violet-400/70">{index}</span>}
        <span className="eyebrow">
          <span className="h-px w-8 bg-gradient-to-r from-violet-400 to-transparent" />
          {eyebrow}
        </span>
      </div>
      <h2 className="heading-lg mt-5 text-white">{title}</h2>
      {description && <p className="mt-5 text-base leading-relaxed text-slate-400">{description}</p>}
    </Reveal>
  );
}
