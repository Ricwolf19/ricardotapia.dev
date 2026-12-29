import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Section } from "@/components/layout/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactComposer } from "@/components/sections/ContactComposer";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { siteConfig } from "@/data/site";
import { features } from "@/lib/env";
import { sectionPageSchema } from "@/lib/schema";
import { sectionMetadata } from "@/lib/sectionCopy";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  return sectionMetadata("contact", locale);
};

const ContactPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contact" });

  const profiles = [
    { name: "LinkedIn", href: siteConfig.socials.linkedin, Icon: FaLinkedin },
    { name: "GitHub", href: siteConfig.socials.github, Icon: FaGithub },
  ];

  return (
    <Section>
      <JsonLd data={sectionPageSchema(locale, "contact")} />
      <Breadcrumbs locale={locale} trail={[{ name: t("title"), path: "/contact" }]} />
      <PageHeader title={t("title")} subtitle={t("subtitle")} />

      <div className="grid gap-12 lg:grid-cols-[1fr_20rem]">
        {features.resend ? (
          <ContactForm
            email={siteConfig.email}
            live
            recaptchaSiteKey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
          />
        ) : (
          <ContactComposer email={siteConfig.email} />
        )}

        {/* Direct channels */}
        <div className="space-y-4">
          <a
            href={`mailto:${siteConfig.email}`}
            className="group border-border bg-surface lift flex items-center gap-4 rounded-lg border p-5"
          >
            <span className="border-border text-foreground group-hover:bg-foreground group-hover:text-background flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors">
              <Mail className="h-5 w-5" aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block font-mono text-sm font-medium">{t("directEmail")}</span>
              <span className="text-foreground-muted block truncate text-xs">
                {siteConfig.email}
              </span>
            </span>
          </a>

          {profiles.map(
            ({ name, href, Icon }) =>
              href && (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border-border bg-surface lift flex items-center gap-4 rounded-lg border p-5"
                >
                  <span className="border-border text-foreground group-hover:bg-foreground group-hover:text-background flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-sm font-medium">{name}</span>
                    <span className="text-foreground-muted block truncate text-xs">
                      {href.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    </span>
                  </span>
                </a>
              ),
          )}
        </div>
      </div>
    </Section>
  );
};

export default ContactPage;
