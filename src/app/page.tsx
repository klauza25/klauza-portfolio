import { Hero } from "@/components/home/Hero";
import {
  AboutPreview,
  CapabilitiesSection,
  CTASection,
  FeaturedProjects,
  TechMarquee,
} from "@/components/home/HomeSections";
import { readContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { projects } = await readContent();

  return (
    <>
      <Hero />
      <TechMarquee />
      <AboutPreview />
      <FeaturedProjects projects={projects} />
      <CapabilitiesSection />
      <CTASection />
    </>
  );
}
