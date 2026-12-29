import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section } from "@/components/layout/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { EducationTimeline } from "@/components/sections/EducationTimeline";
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
  return sectionMetadata("experience", locale);
};

const ExperiencePage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "experience" });

  return (
    <Section>
      <JsonLd data={sectionPageSchema(locale, "experience")} />
      <Breadcrumbs locale={locale} trail={[{ name: t("title"), path: "/experience" }]} />
      <PageHeader title={t("title")} subtitle={t("subtitle")} />

      <h2 className="sr-only">{t("roles")}</h2>
      <ExperienceTimeline />

      <h2 className="mt-16 mb-8 text-2xl tracking-tight">{t("educationTitle")}</h2>
      <EducationTimeline />
    </Section>
  );
};

export default ExperiencePage;
