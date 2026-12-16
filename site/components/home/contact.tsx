import { Button } from "@/components/primitives/button";
import { SectionHeader } from "@/components/primitives/section-header";
import { site } from "@/config";
import { SocialLinks } from "./social-links";

/**
 * Contact — closing chapter. Primary "say hello" mailto CTA plus the socials
 * row (same pattern as the hero). Section id="contact" is a nav target.
 */
export function Contact() {
  return (
    <section id="contact" className="py-[72px] md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          overline="Contact"
          title="Let's build something boring that stays up."
          meta="For collaboration, questions, or a good argument about infrastructure."
        />
        <div className="mt-12 flex flex-wrap items-center gap-6">
          <Button asChild>
            <a href={`mailto:${site.links.email}`}>say hello</a>
          </Button>
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
