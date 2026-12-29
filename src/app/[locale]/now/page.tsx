import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { nowProjects } from "@/data/projects";
import { Section } from "@/components/layout/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { sectionPageSchema } from "@/lib/schema";
import { sectionMetadata } from "@/lib/sectionCopy";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  return sectionMetadata("now", locale);
};

const NowPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "now" });

  return (
    <Section>
      <JsonLd data={sectionPageSchema(locale, "now")} />
      <Breadcrumbs locale={locale} trail={[{ name: t("title"), path: "/now" }]} />
      <PageHeader title={t("title")} subtitle={t("subtitle")} />

      <h2 className="sr-only">{t("title")}</h2>
      {nowProjects.length === 0 ? (
        <p className="text-foreground-muted py-12 text-center">{t("empty")}</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {nowProjects.map((project) => (
            <ProjectCard key={project.id} project={project} activeNow />
          ))}
        </div>
      )}
    </Section>
  );
};

export default NowPage;
