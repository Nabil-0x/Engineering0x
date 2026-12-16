"use client";

import * as React from "react";
import { useGSAP } from "@gsap/react";

import { SectionHeader } from "@/components/primitives/section-header";
import { Tag } from "@/components/primitives/tag";
import { site } from "@/config";
import { reveal, useReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "ai", label: "AI/ML" },
  { id: "backend", label: "Backend" },
  { id: "systems", label: "Systems" },
] as const;

type TabId = (typeof TABS)[number]["id"];

/**
 * Skills — the skill matrix from PLAN.md §4, implemented with native WAI-ARIA
 * tabs (no dependency): role=tablist/tab/tabpanel, aria-selected, roving
 * tabindex, Left/Right arrows move focus, inactive panels are hidden. Tabs are
 * the family's wide stamps (active = blue temper fill); the panel is a plate
 * and skills are stamps. Armed reveal guarded by useReducedMotion().
 */
export function Skills() {
  const [active, setActive] = React.useState<TabId>("ai");
  const listRef = React.useRef<HTMLDivElement>(null);
  const tabRefs = React.useRef<Partial<Record<TabId, HTMLButtonElement | null>>>({});
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !listRef.current) return;
      reveal(listRef.current, { y: 24 });
    },
    { dependencies: [reduced], scope: listRef }
  );

  const onTablistKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const order = TABS.map((tab) => tab.id);
    const index = order.indexOf(active);
    let next: number | null = null;
    if (event.key === "ArrowRight") next = (index + 1) % order.length;
    if (event.key === "ArrowLeft") next = (index - 1 + order.length) % order.length;
    if (next === null) return;
    event.preventDefault();
    const id = order[next];
    setActive(id);
    tabRefs.current[id]?.focus();
  };

  return (
    <section id="skills" className="pt-[72px] md:pt-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          overline="Skills"
          title="The skill matrix"
          meta="Three benches — AI/ML, backend, systems — and the tools that live on each."
        />
        <div ref={listRef} className="mt-12">
          <div
            role="tablist"
            aria-label="Skill groups"
            onKeyDown={onTablistKeyDown}
            className="inline-flex max-w-full flex-wrap gap-2"
          >
            {TABS.map((tab) => {
              const selected = active === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`skills-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`skills-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(tab.id)}
                  className="gs-stamp gs-stamp--wide bench-tab"
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          {TABS.map((tab) => (
            <div
              key={tab.id}
              id={`skills-panel-${tab.id}`}
              role="tabpanel"
              aria-labelledby={`skills-tab-${tab.id}`}
              className={cn("mt-4", active !== tab.id && "hidden")}
            >
              {/* the plate sets display:block, so hiding lives on this wrapper */}
              <div className="gs-plate p-6">
                <div className="flex flex-wrap gap-2">
                  {site.skills[tab.id].map((skill) => (
                    <Tag key={skill} label={skill} variant={tab.id === "ai" ? "ai" : "tech"} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
