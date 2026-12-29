import { getLocale, getTranslations } from "next-intl/server";
import { stackGroups } from "@/data/stack";
import { techUsage } from "@/lib/techUsage";
import { StackExplorer } from "./StackExplorer";
import { TechIcon, techColor } from "./TechIcon";

/** /stack: resolves labels, logos and usage on the server for `StackExplorer`. */
export const StackGroups = async () => {
  const t = await getTranslations("stack");
  const locale = await getLocale();

  return (
    <>
      <p className="text-foreground-muted -mt-4 mb-10 text-sm">{t("hint")}</p>
      <StackExplorer
        labels={{
          usedIn: t("usedIn"),
          officialSite: t("officialSite"),
        }}
        groups={stackGroups.map((group) => ({
          id: group.id,
          label: t(`groups.${group.id}`),
          // An assistant or a desktop app belongs to the way of working, not to a project.
          unused: t(group.id === "ai" || group.id === "workflow" ? "partOfWork" : "noProjects"),
          items: group.technologies.map((tech) => ({
            slug: tech.slug,
            name: tech.name,
            url: tech.url,
            color: techColor(tech.slug),
            icon: <TechIcon slug={tech.slug} />,
            usage: techUsage(tech.slug, locale),
          })),
        }))}
      />
    </>
  );
};
