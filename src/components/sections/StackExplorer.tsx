"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/routing";
import type { TechUsage } from "@/lib/techUsage";
import { cn } from "@/lib/utils";

interface StackItem {
  slug: string;
  name: string;
  url: string;
  color?: string;
  /** Rendered on the server, so no logo ships as JavaScript. */
  icon: ReactNode;
  usage: TechUsage;
}

interface StackExplorerProps {
  /** `unused` is what a technology with no project or company behind it says. */
  groups: { id: string; label: string; unused: string; items: StackItem[] }[];
  labels: { usedIn: string; officialSite: string };
}

/**
 * /stack: a tile per technology. Choosing one opens, under its group, the case
 * studies and companies where it was used; choosing it again closes it.
 */
export const StackExplorer = ({ groups, labels }: StackExplorerProps) => {
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  return (
    <div className="space-y-12">
      {groups.map((group) => {
        const open = group.items.find((item) => item.slug === openSlug);
        const panelId = `stack-panel-${group.id}`;

        return (
          <section key={group.id} aria-labelledby={`stack-${group.id}`}>
            <h2
              id={`stack-${group.id}`}
              className="border-border mb-4 border-b pb-2 text-lg tracking-tight"
            >
              {group.label}
            </h2>

            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {group.items.map((item) => {
                const isOpen = item.slug === openSlug;
                return (
                  <li key={item.slug}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={isOpen ? panelId : undefined}
                      onClick={() => setOpenSlug(isOpen ? null : item.slug)}
                      style={
                        { "--brand": item.color ?? "var(--color-foreground)" } as CSSProperties
                      }
                      className={cn(
                        "group flex h-full min-h-14 w-full items-center gap-3 rounded-md border px-3 py-2.5 text-left font-mono text-sm transition-colors",
                        isOpen
                          ? "border-foreground bg-surface-elevated"
                          : "border-border hover:border-foreground/40 hover:bg-surface-elevated",
                      )}
                    >
                      <span className="shrink-0 text-(--brand) [&_svg]:size-6">{item.icon}</span>
                      <span className="min-w-0 leading-tight [overflow-wrap:anywhere]">
                        {item.name}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div id={panelId}>
              {open && (
                <div
                  key={open.slug}
                  className="fade-in border-border bg-surface-elevated mt-2 rounded-md border p-4 sm:p-5"
                >
                  <h3 className="font-mono text-sm">
                    {open.name}
                    {(open.usage.projects.length > 0 || open.usage.companies.length > 0) && (
                      <span className="text-foreground-muted">: {labels.usedIn}</span>
                    )}
                  </h3>
                  {open.usage.projects.length === 0 && open.usage.companies.length === 0 && (
                    <p className="text-foreground-muted mt-2 text-sm">{group.unused}</p>
                  )}
                  {open.usage.projects.length > 0 && (
                    <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                      {open.usage.projects.map((p) => (
                        <li key={p.slug}>
                          <Link
                            href={{ pathname: "/projects/[slug]", params: { slug: p.slug } }}
                            className="inline-flex min-h-6 items-center text-sm underline underline-offset-4"
                          >
                            {p.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  {open.usage.companies.length > 0 && (
                    <p className="text-foreground-muted mt-2 text-sm">
                      {open.usage.companies.join(", ")}
                    </p>
                  )}
                  {open.url && (
                    <a
                      href={open.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground-muted hover:text-foreground mt-3 inline-flex min-h-6 items-center gap-1 text-sm"
                    >
                      {labels.officialSite}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  )}
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
};
