import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { siteUrl } from "../../data/services";

type SeoHeadProps = {
  title: string;
  description: string;
  canonicalUrl: string;
  ogImage: string;
  robots?: string;
  schema?: object | object[];
};

const DEFAULT_ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
const SCHEMA_ATTR = "data-jervix-schema";

function toAbsoluteUrl(urlOrPath: string): string {
  if (/^https?:\/\//i.test(urlOrPath)) {
    return urlOrPath;
  }
  const normalizedPath = urlOrPath.startsWith("/") ? urlOrPath : `/${urlOrPath}`;
  return `${siteUrl}${normalizedPath}`;
}

export default function SeoHead({
  title,
  description,
  canonicalUrl,
  ogImage,
  robots = DEFAULT_ROBOTS,
  schema,
}: SeoHeadProps) {
  const absoluteOgImage = toAbsoluteUrl(ogImage);

  useEffect(() => {
    const schemas = Array.isArray(schema) ? schema : schema ? [schema] : [];
    const inserted: HTMLScriptElement[] = [];

    document.head
      .querySelectorAll(`script[type="application/ld+json"][${SCHEMA_ATTR}]`)
      .forEach((el) => el.remove());

    schemas.forEach((item) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute(SCHEMA_ATTR, "true");
      script.text = JSON.stringify(item);
      document.head.appendChild(script);
      inserted.push(script);
    });

    return () => {
      inserted.forEach((el) => el.remove());
    };
  }, [schema]);

  return (
    <Helmet prioritizeSeoTags>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Jervix Technologies" />
      <meta property="og:image" content={absoluteOgImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteOgImage} />
    </Helmet>
  );
}
