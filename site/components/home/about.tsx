import { SectionHeader } from "@/components/primitives/section-header";
import { site } from "@/config";

/**
 * About — the "open lab notebook" voice from config.intro, expanded into what
 * this site is, what it publishes, and the "boring is working" philosophy.
 * config.bio is null, so there are no personal biography claims here — only
 * config.name/config.role where natural, and a generic "currently building"
 * line.
 */
export function About() {
  return (
    <section id="about" className="py-32 md:py-48">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          overline="About"
          title="An open lab notebook"
          meta="What this site is, what it publishes, and why the goal is boring."
        />
        <div className="mt-12 flex max-w-2xl flex-col gap-6">
          <p className="text-lg leading-[1.4] tracking-[-0.005em] text-text-secondary">
            Engineering0x is the open lab notebook of {site.name}, an {site.role}. Everything here
            is written where the work happens — at the same terminal, in the same repos, on the
            same infrastructure the lab runs on.
          </p>
          <p className="text-lg leading-[1.4] tracking-[-0.005em] text-text-secondary">
            What gets published is the transcript of work that actually ran: field notes from
            applied ML, post-mortems from production, and tutorials that show the whole path —
            trade-offs, dead ends and all.
          </p>
          <p className="text-lg leading-[1.4] tracking-[-0.005em] text-text-secondary">
            The philosophy is straightforward: boring is working. Databases, queues and services
            are engineered so that midnight pages never happen — the infrastructure is
            unremarkable on purpose.
          </p>
          <p className="border-t border-border-subtle pt-6 font-mono text-base text-text-secondary">
            <span className="text-accent-primary">$</span> currently building: applied ML in
            production, and the infrastructure to keep it boring
          </p>
        </div>
      </div>
    </section>
  );
}
