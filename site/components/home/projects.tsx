import { SectionHeader } from "@/components/primitives/section-header";
import { Tag } from "@/components/primitives/tag";
import { site } from "@/config";
import { stamp } from "@/lib/heat";
import { RevealGroup } from "./reveal-group";

/**
 * Projects — reads `site.projects`; renders nothing when the array is empty.
 * When populated: a SectionHeader and a 3-column grid of family plates (initials
 * stamp, name, description, stack tags as stamps, optional accent link), with
 * the staggered armed reveal via the client RevealGroup wrapper.
 */
export function Projects() {
  if (site.projects.length === 0) return null;

  return (
    <section id="projects" className="pt-[72px] md:pt-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          overline="Projects"
          title="Selected work"
          meta="A few systems and experiments shipped from the lab bench."
        />
        <RevealGroup className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {site.projects.map((project) => (
            <article key={project.name} className="gs-plate bench-plate gap-4 p-6">
              <div className="flex items-center gap-3">
                <span className="gs-stamp" aria-hidden>
                  {stamp(project.name)}
                </span>
                <h3 className="text-[1.12rem] font-semibold leading-[1.3] text-text-primary md:text-[1.25rem]">
                  {project.name}
                </h3>
              </div>
              <p className="text-base leading-[1.7] text-text-secondary">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Tag key={tech} label={tech} variant="tech" />
                ))}
              </div>
              {project.href ? (
                <a
                  href={project.href}
                  className="mt-auto inline-flex min-h-[44px] w-fit items-center gap-2 font-mono text-sm text-accent-primary transition-colors duration-200 hover:text-accent-hover"
                >
                  view project
                  <span aria-hidden>{"\u2192"}</span>
                </a>
              ) : null}
            </article>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
