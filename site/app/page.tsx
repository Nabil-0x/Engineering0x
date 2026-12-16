import { About } from "@/components/home/about";
import { Contact } from "@/components/home/contact";
import { Chapters, Footer } from "@/components/home/footer";
import { Header } from "@/components/home/header";
import { Hero } from "@/components/home/hero";
import { Projects } from "@/components/home/projects";
import { Skills } from "@/components/home/skills";
import { BentoCard } from "@/components/primitives/bento-card";
import { PostCard } from "@/components/primitives/post-card";
import { SectionHeader } from "@/components/primitives/section-header";
import labGrid from "@/public/lab-grid.svg";
import { site } from "@/config";

export default function Home() {
  return (
    <>
      <main id="main" className="w-full max-w-full overflow-x-hidden">
        <Header />
        <Hero />

        {/* Bento — gapless: 2x2 image, 2x1 typography, 1x1 typography, 1x1 metric, 1x1 metric = 9 cells */}
        <section id="work" className="pt-[72px] md:pt-28">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeader
              overline="Work"
              title="A lab bench, not a showcase"
              meta="A running record of systems, experiments and the occasional yak shave — written where the work happens."
            />
            <div className="mt-12 grid grid-flow-dense grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-fr md:gap-6">
              <BentoCard
                variant="image"
                image={{ src: labGrid.src, alt: "Abstract dashboard of the lab" }}
                overline="Field notes"
                title="Building at the terminal"
                description="A running log of applied AI and backend work — data pipelines, inference services, and the boring infrastructure that keeps them alive."
                meta="40+ entries · updated weekly"
              />
              <BentoCard
                variant="typography"
                overline="Systems"
                title="Backend systems engineered to stay boring"
                description="Databases, queues and services designed so that midnight pages never happen. The goal is boring: it means everything is working."
              />
              <BentoCard
                variant="typography"
                overline="ML"
                title="Applied ML, end to end"
                description="From data cleaning to production inference, with the trade-offs written down."
              />
              {site.stats.map((stat) => (
                <BentoCard
                  key={stat.label}
                  variant="metric"
                  figure={stat.figure}
                  caption={stat.label}
                />
              ))}
            </div>
          </div>
        </section>

        <About />
        <Skills />

        {/* Post cards */}
        <section id="writing" className="pt-[72px] md:pt-28">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeader
              overline="Writing"
              title="Notes from the lab bench"
              meta="Field reports, post-mortems and tutorials — every post is a transcript of work that actually ran."
            />
            <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
              {site.posts.map((post, i) => (
                <PostCard key={post.title} post={post} featured={i === 0} />
              ))}
            </div>
          </div>
        </section>

        <Projects />
        <Contact />
      </main>
      <Chapters />
      <Footer />
    </>
  );
}
