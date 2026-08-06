import { SectionHeader } from "@/components/primitives/section-header";
import { Tag } from "@/components/primitives/tag";
import { site } from "@/config";
import { RevealGroup } from "./reveal-group";

/**
 * Projects — reads `site.projects`; renders nothing when the array is empty.
 * When populated: a SectionHeader and a responsive grid of bordered cards
 * (name, description, stack tags, optional accent link), with a staggered
 * scroll reveal via the client RevealGroup wrapper.
 */
export function Projects() {
  if (site.projects.length === 0) return null;

  return (
    <section className="py-32 md:py-48">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          overline="Projects"
          title="Selected work"
          meta="A few systems and experiments shipped from the lab bench."
        />
        <RevealGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {site.projects.map((project) => (
            <article
              key={project.name}
              className="flex flex-col gap-4 rounded-xl border border-border-default bg-surface-secondary p-6"
            >
              <h3 className="text-2xl font-medium leading-[1.2] text-text-primary">
                {project.name}
              </h3>
              <p className="text-base leading-normal text-text-secondary">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Tag key={tech} label={tech} variant="tech" />
                ))}
              </div>
              {project.href ? (
                <a
                  href={project.href}
                  className="mt-auto inline-flex w-fit items-center gap-2 font-mono text-sm text-accent-primary transition-colors duration-200 hover:text-accent-hover"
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
