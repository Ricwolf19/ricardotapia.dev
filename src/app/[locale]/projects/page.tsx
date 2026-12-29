import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { workProjects } from "@/data/projects";
import { Section } from "@/components/layout/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { localize } from "@/lib/localize";
import { sectionMetadata } from "@/lib/sectionCopy";
import { collectionPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  return sectionMetadata("projects", locale);
};

const WorkPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "work" });

  return (
    <Section>
      <JsonLd
        data={collectionPageSchema(
          locale,
          workProjects.map((p) => ({ slug: p.slug, name: localize(p.title, locale) })),
        )}
      />
      <Breadcrumbs locale={locale} trail={[{ name: t("title"), path: "/projects" }]} />
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <ProjectGrid projects={workProjects} />
    </Section>
  );
};

export default WorkPage;
