"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/primitives/button";
import { Glyph } from "@/components/primitives/glyph";
import { site } from "@/config";
import { current } from "@/lib/family";

const mailto = `mailto:${site.links.email}`;

/**
 * Header — DESIGN.md §5.2. Sticky scrim (the single sanctioned blur), the
 * family lockup (gold S to glyphsmith.dev, the mono wordmark with its blue
 * caret, the chapter mark CH. V · THE ENGINEERING), desktop links inline, mobile links in a Radix Dialog
 * sheet (focus-trapped, Escape closes, motion-reduce-safe translate
 * transitions). Nav links come from `site.nav` and resolve to sections that
 * exist on the page.
 */
export function Header() {
  const [open, setOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-40 border-b border-border-subtle bg-surface-primary/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4">
        <div className="gs-lockup">
          <a
            className="gs-lockup__s"
            href="https://glyphsmith.dev/"
            rel="me"
            aria-label="Glyphsmith: the hub and the last chapter"
          >
            <Glyph />
          </a>
          <a
            href="#main"
            aria-label="Ann Naser Nabil home"
            className="gs-lockup__name inline-flex min-h-[44px] items-center font-mono text-sm text-text-primary"
          >
            {site.wordmark}
            <span aria-hidden className="text-accent-primary">
              {"\u258D"}
            </span>
          </a>
          <span className="gs-chmark">
            <b>Ch. {current.numeral}</b>
            <span className="gs-chmark__t"> · {current.chapterTitle}</span>
          </span>
        </div>

        {/* desktop */}
        <div className="hidden items-center gap-6 lg:flex">
          {site.nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[44px] items-center font-mono text-sm text-text-tertiary transition-colors duration-200 hover:text-text-primary"
            >
              {link.label}
            </a>
          ))}
          <Button asChild>
            <a href={mailto}>say hello</a>
          </Button>
        </div>

        {/* mobile sheet */}
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild>
            <button
              type="button"
              aria-label="Open menu"
              className="inline-flex h-11 w-11 flex-none items-center justify-center text-text-primary transition-colors duration-200 hover:bg-surface-veil lg:hidden"
            >
              <Menu aria-hidden className="size-5" />
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-surface-primary/80" />
            <Dialog.Content
              className="fixed inset-y-0 right-0 z-50 flex w-[300px] max-w-[85vw] flex-col border-l border-border-default bg-surface-elevated p-6 transition-transform duration-300 ease-out motion-reduce:transition-none data-[state=open]:translate-x-0 data-[state=closed]:translate-x-full"
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-sm text-text-primary">
                  {site.wordmark}
                  <span aria-hidden className="text-accent-primary">
                    {"\u258D"}
                  </span>
                </p>
                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label="Close menu"
                    className="inline-flex h-11 w-11 flex-none items-center justify-center text-text-primary transition-colors duration-200 hover:bg-surface-veil"
                  >
                    <X aria-hidden className="size-5" />
                  </button>
                </Dialog.Close>
              </div>

              <Dialog.Title className="sr-only">Navigation</Dialog.Title>
              <Dialog.Description className="sr-only">
                Site navigation for Ann Naser Nabil
              </Dialog.Description>

              <nav className="mt-6 flex flex-col">
                {site.nav.map((link) => (
                  <Dialog.Close asChild key={link.href}>
                    <a
                      href={link.href}
                      className="border-b border-border-subtle py-4 font-mono text-base text-text-tertiary transition-colors duration-200 hover:text-text-primary"
                    >
                      {link.label}
                    </a>
                  </Dialog.Close>
                ))}
              </nav>

              <div className="mt-auto pt-6">
                <Button asChild className="w-full">
                  <a href={mailto}>say hello</a>
                </Button>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </nav>
  );
}
