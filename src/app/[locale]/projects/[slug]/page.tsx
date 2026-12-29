import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight, ExternalLink, Globe, Lock } from "lucide-react";
import { Link } from "@/i18n/routing";
import { projectSlugs } from "@/data/projects";
import { getCaseStudy, type CaseStudy } from "@/lib/caseStudy";
import { pageMetadata } from "@/lib/seo";
import { creativeWorkSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { MdxBody } from "@/components/mdx/MdxBody";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { Section } from "@/components/layout/Section";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";

export const generateStaticParams = () => projectSlugs.map((slug) => ({ slug }));

/** Covers share the cards' 16:10 box; the file is scaled and cropped to it. */
const COVER_SIZE = { width: 1600, height: 1000 };

/** A list of project links (sidebar). Private links are rendered muted. */
const LinkList = ({
  links,
  muted = false,
}: {
  links: CaseStudy["publicLinks"];
  muted?: boolean;
}) => (
  <ul className="space-y-2">
    {links.map((link) => (
      <li key={link.url}>
        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 font-mono text-sm ${
            muted
              ? "text-foreground-muted hover:text-foreground"
              : "text-accent hover:text-accent-hover"
          }`}
        >
          {link.label}
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </li>
    ))}
  </ul>
);

/** Expandable detail for a single monorepo app. */
const AppDetails = ({ app }: { app: CaseStudy["publicApps"][number] }) => (
  <details className="group border-border bg-surface rounded-lg border p-4">
    <summary className="flex cursor-pointer items-center justify-between font-mono text-sm">
      <span>{app.name}</span>
      {app.url && (
        <a
          href={app.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={app.name}
          className="text-accent hover:text-accent-hover inline-flex size-6 items-center justify-center"
        >
          <ExternalLink className="h-4 w-4" aria-hidden />
        </a>
      )}
    </summary>
    <p className="text-foreground-muted mt-2 text-sm">{app.description}</p>
    <div className="mt-2 flex flex-wrap gap-1.5">
      {app.features.map((f) => (
        <Badge key={f}>{f}</Badge>
      ))}
    </div>
  </details>
);

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> => {
  const { locale, slug } = await params;
  const study = await getCaseStudy(slug, locale);
  if (!study) return {};
  // The route owns opengraph-image.tsx / twitter-image.tsx: no images here.
  return pageMetadata(
    locale,
    `/projects/${slug}`,
    { title: study.seoTitle, description: study.seoDescription },
    { ownImage: true, type: "article" },
  );
};

const CaseStudyPage = async ({ params }: { params: Promise<{ locale: string; slug: string }> }) => {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const study = await getCaseStudy(slug, locale);
  if (!study) notFound();
  const { content, contribution, publicLinks, privateLinks, publicApps, privateApps } = study;

  const t = await getTranslations({ locale, namespace: "work.caseStudy" });
  const tStatus = await getTranslations({ locale, namespace: "status" });
  const tWork = await getTranslations({ locale, namespace: "work" });

  // Per-project structured data: a CreativeWork for the case study (the breadcrumb
  // trail is emitted by <Breadcrumbs/>), so search engines can surface a rich result.
  const jsonLd = creativeWorkSchema(locale, {
    slug,
    title: study.title,
    description: study.seoDescription,
    image: study.cover,
    keywords: study.keywords,
    liveUrl: study.liveUrl,
    repoUrl: study.repoUrl,
  });

  return (
    <Section>
      <JsonLd data={jsonLd} />
      <Breadcrumbs
        locale={locale}
        trail={[
          { name: tWork("title"), path: "/projects" },
          { name: study.title, path: `/projects/${slug}` },
        ]}
      />

      <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_16rem]">
        {/* Main content */}
        <article>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{study.category.toUpperCase()}</Badge>
            <Badge variant={study.status === "production" ? "production" : "development"}>
              {tStatus(study.status)}
            </Badge>
          </div>
          <h1 className="mt-4 text-3xl tracking-tight sm:text-4xl">{study.title}</h1>
          <p className="text-foreground-muted mt-3 max-w-2xl text-lg">{study.tagline}</p>

          {study.cover && (
            <Image
              src={study.cover}
              alt={t("coverAlt", { title: study.title })}
              {...COVER_SIZE}
              priority
              sizes="(max-width: 1024px) 100vw, 768px"
              className="border-border mt-8 aspect-[16/10] w-full rounded-lg border object-cover"
            />
          )}

          {contribution && (
            <section className="border-border mt-8 rounded-lg border p-5">
              <h2 className="text-foreground-dim font-mono text-xs tracking-widest uppercase">
                {t("contribution")}
              </h2>
              <p className="mt-3 flex flex-wrap items-baseline gap-x-3 font-mono text-sm">
                {contribution.role}
                {contribution.period && (
                  <span className="text-foreground-dim text-xs">{contribution.period}</span>
                )}
              </p>
              <ul className="text-foreground-muted mt-3 max-w-2xl list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
                {contribution.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </section>
          )}

          {/* `lang` marks a body still served in the default locale, so neither a
              screen reader nor a crawler is told Spanish prose is English. */}
          <div
            className="prose prose-neutral dark:prose-invert mt-8 max-w-none"
            lang={content.locale !== locale ? content.locale : undefined}
          >
            <MdxBody source={content.body} />
          </div>

          {study.gallery.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-4 font-mono text-2xl tracking-tight">{t("gallery")}</h2>
              <ProjectGallery title={study.title} images={study.gallery} />
            </section>
          )}

          {(publicApps.length > 0 || privateApps.length > 0) && (
            <section className="mt-12">
              <h2 className="mb-4 font-mono text-2xl tracking-tight">{t("subApps")}</h2>

              {publicApps.length > 0 && (
                <div className="mb-6">
                  <p className="text-foreground-dim mb-2 inline-flex items-center gap-1.5 font-mono text-xs tracking-widest uppercase">
                    <Globe className="h-3.5 w-3.5" />
                    {t("publicLinks")}
                  </p>
                  <div className="space-y-2">
                    {publicApps.map((app) => (
                      <AppDetails key={app.slug} app={app} />
                    ))}
                  </div>
                </div>
              )}

              {privateApps.length > 0 && (
                <div>
                  <p className="text-foreground-dim mb-2 inline-flex items-center gap-1.5 font-mono text-xs tracking-widest uppercase">
                    <Lock className="h-3.5 w-3.5" />
                    {t("privateLinks")}
                  </p>
                  <div className="space-y-2">
                    {privateApps.map((app) => (
                      <AppDetails key={app.slug} app={app} />
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}
        </article>

        {/* Meta sidebar */}
        <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          {study.noLinkReason && (
            <div>
              <h2 className="text-foreground-dim mb-3 font-mono text-xs tracking-widest uppercase">
                {t("links")}
              </h2>
              <p className="text-foreground-muted inline-flex items-start gap-1.5 text-sm">
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                {t(`noLinks.${study.noLinkReason}`)}
              </p>
            </div>
          )}
          {(publicLinks.length > 0 || privateLinks.length > 0) && (
            <div>
              <h2 className="text-foreground-dim mb-3 font-mono text-xs tracking-widest uppercase">
                {t("links")}
              </h2>

              {publicLinks.length > 0 && (
                <div className="mb-4">
                  <p className="text-foreground-dim mb-2 inline-flex items-center gap-1.5 font-mono text-[0.65rem] tracking-widest uppercase">
                    <Globe className="h-3 w-3" />
                    {t("publicLinks")}
                  </p>
                  <LinkList links={publicLinks} />
                </div>
              )}

              {privateLinks.length > 0 && (
                <div>
                  <p className="text-foreground-dim mb-2 inline-flex items-center gap-1.5 font-mono text-[0.65rem] tracking-widest uppercase">
                    <Lock className="h-3 w-3" />
                    {t("privateLinks")}
                  </p>
                  <LinkList links={privateLinks} muted />
                </div>
              )}
            </div>
          )}

          <div>
            <h2 className="text-foreground-dim mb-3 font-mono text-xs tracking-widest uppercase">
              {t("stack")}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {study.technologies.map((tech) => (
                <Badge key={tech.slug}>{tech.name}</Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Prev / Next */}
      <nav className="border-border mt-16 flex items-center justify-between gap-4 border-t pt-8">
        {study.prev ? (
          <Link
            href={{ pathname: "/projects/[slug]", params: { slug: study.prev.slug } }}
            className="text-foreground-muted hover:text-foreground inline-flex items-center gap-1.5 font-mono text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            {study.prev.title}
          </Link>
        ) : (
          <span />
        )}
        {study.next ? (
          <Link
            href={{ pathname: "/projects/[slug]", params: { slug: study.next.slug } }}
            className="text-foreground-muted hover:text-foreground inline-flex items-center gap-1.5 font-mono text-sm"
          >
            {study.next.title}
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </Section>
  );
};

export default CaseStudyPage;
