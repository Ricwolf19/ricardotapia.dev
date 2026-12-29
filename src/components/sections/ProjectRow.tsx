import { getLocale, getTranslations } from "next-intl/server";
import { ArrowUpRight, ExternalLink, Lock } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Link } from "@/i18n/routing";
import type { Project } from "@/types";
import { getPublicUrl } from "@/data/projects";
import { localize } from "@/lib/localize";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { ProjectThumbnail } from "./ProjectThumbnail";

interface ProjectRowProps {
  project: Project;
  index: number;
}

/** Row in the featured projects list (Home). Server-rendered; links to the case
 * study + a shortcut to the public target (live site or source repo). The
 * scroll-in entrance is pure CSS (`.reveal`). */
export const ProjectRow = async ({ project, index }: ProjectRowProps) => {
  const t = await getTranslations("home.featured");
  const tWork = await getTranslations("work");
  const tStatus = await getTranslations("status");
  const locale = await getLocale();
  const title = localize(project.title, locale);
  const pub = getPublicUrl(project);
  const shortcutLabel = pub?.kind === "repo" ? t("viewRepo") : t("viewLive");

  return (
    <li className="border-border border-b" style={{ "--i": index } as React.CSSProperties}>
      <div className="group/row relative flex items-center gap-4 py-5 sm:gap-5 sm:px-3">
        {/* Ink bar on hover */}
        <span className="bg-foreground absolute top-0 left-0 h-full w-0.5 origin-top scale-y-0 transition-transform duration-200 group-hover/row:scale-y-100" />

        <span className="text-foreground-dim group-hover/row:text-foreground w-7 shrink-0 font-mono text-sm tabular-nums transition-colors">
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Main area -> case study */}
        <Link
          href={{ pathname: "/projects/[slug]", params: { slug: project.slug } }}
          className="flex min-w-0 flex-1 items-center gap-4"
        >
          <ProjectThumbnail
            project={project}
            priority={index === 0}
            compact
            sizes="120px"
            className="border-border hidden aspect-[16/10] w-28 shrink-0 rounded-md border sm:flex"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-mono text-lg tracking-tight">{title}</h3>
              <Badge variant="accent">{project.category.toUpperCase()}</Badge>
              <Badge variant={project.status === "production" ? "production" : "development"}>
                {tStatus(project.status)}
              </Badge>
            </div>
            <p className="text-foreground-muted mt-1.5 line-clamp-1 text-sm">
              {localize(project.tagline, locale)}
            </p>
          </div>
        </Link>

        {/* Quick shortcut to the public target (live site or repo) — also on mobile */}
        {pub ? (
          <a
            href={pub.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${shortcutLabel}: ${title}`}
            className={cn(buttonVariants({ variant: "secondary", size: "sm" }), "shrink-0")}
          >
            {shortcutLabel}
            {pub.kind === "repo" ? (
              <FaGithub className="h-3.5 w-3.5" />
            ) : (
              <ExternalLink className="h-3.5 w-3.5" />
            )}
          </a>
        ) : (
          <span className="border-border text-foreground-dim inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3.5 font-mono text-xs">
            <Lock className="h-3.5 w-3.5" />
            {tWork("private")}
          </span>
        )}

        <ArrowUpRight className="text-foreground-dim group-hover/row:text-foreground hidden h-5 w-5 shrink-0 transition-all group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5 sm:block" />
      </div>
    </li>
  );
};
