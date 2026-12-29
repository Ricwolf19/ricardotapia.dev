import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section } from "@/components/layout/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { StackGroups } from "@/components/sections/StackGroups";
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
  return sectionMetadata("stack", locale);
};

const StackPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "stack" });

  return (
    <Section>
      <JsonLd data={sectionPageSchema(locale, "stack")} />
      <Breadcrumbs locale={locale} trail={[{ name: t("title"), path: "/stack" }]} />
      <PageHeader title={t("title")} subtitle={t("subtitle")} />

      <StackGroups />
    </Section>
  );
};

export default StackPage;
