import FeaturedProjects from "@/components/FeaturedProjects";
import ProjectArchive from "@/components/ProjectArchive";
import { ViewAll } from "@/components/Services";
import SectionHead from "@/components/ui/SectionHead";
import { projects } from "@/data/content";

export default function Work() {
  // Three stacked cards on top; every other project goes in the grid below.
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const rest = projects.filter((p) => !featured.includes(p));
  return (
    <section id="work" className="relative py-24 sm:py-32" aria-labelledby="work-title">
      <div className="container-x relative">
        <SectionHead id="work-title" eyebrow="My portfolio" solid="Featured" outline="Projects." aside={<ViewAll href="#archive" label="View all" />} />
        <FeaturedProjects items={featured} />
        <div id="archive" className="scroll-mt-24">
          <ProjectArchive items={rest} />
        </div>
      </div>
    </section>
  );
}
