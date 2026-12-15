import { useEffect } from "react";

type SeoProps = {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  type?: "website" | "article";
  noindex?: boolean;
  /** One or more JSON-LD schema objects */
  jsonLd?: Record<string, any> | Array<Record<string, any>>;
};

const CANONICAL_ORIGIN = "https://goshift.in";
const DEFAULT_OG_IMAGE = `${CANONICAL_ORIGIN}/og-image.png`;

function toAbsoluteUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  const normalized = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${CANONICAL_ORIGIN}${normalized}`;
}

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([key, value]) => {
    element!.setAttribute(key, value);
  });
}

function upsertLink(selector: string, attributes: Record<string, string>) {
  let link = document.head.querySelector<HTMLLinkElement>(selector);
  if (!link) {
    link = document.createElement("link");
    document.head.appendChild(link);
  }
  Object.entries(attributes).forEach(([key, value]) => {
    link!.setAttribute(key, value);
  });
}

export function Seo({ title, description, canonical, ogImage, type = "website", noindex = false, jsonLd }: SeoProps) {
  useEffect(() => {
    const fullTitle = title.includes("GoShift") ? title : `${title} | GoShift`;
    document.title = fullTitle;

    const existingRobots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (noindex) {
      upsertMeta('meta[name="robots"]', { name: "robots", content: "noindex, follow" });
    } else if (existingRobots) {
      existingRobots.parentElement?.removeChild(existingRobots);
    }

    const resolvedCanonical = toAbsoluteUrl(
      canonical ?? (typeof window !== "undefined" ? window.location.pathname || "/" : "/")
    );
    const resolvedOgImage = toAbsoluteUrl(ogImage ?? DEFAULT_OG_IMAGE);

    // Basic description
    upsertMeta('meta[name="description"]', {
      name: "description",
      content: description,
    });

    // Open Graph
    upsertMeta('meta[property="og:title"]', {
      property: "og:title",
      content: fullTitle,
    });
    upsertMeta('meta[property="og:description"]', {
      property: "og:description",
      content: description,
    });
    upsertMeta('meta[property="og:type"]', {
      property: "og:type",
      content: type,
    });
    upsertMeta('meta[property="og:image"]', {
      property: "og:image",
      content: resolvedOgImage,
    });
    upsertMeta('meta[property="og:url"]', {
      property: "og:url",
      content: resolvedCanonical,
    });

    // Self-referencing canonical and hreflang="en"
    upsertLink('link[rel="canonical"]', {
      rel: "canonical",
      href: resolvedCanonical,
    });
    upsertLink('link[rel="alternate"][hreflang="en"]', {
      rel: "alternate",
      hreflang: "en",
      href: resolvedCanonical,
    });

    // Twitter
    upsertMeta('meta[name="twitter:card"]', {
      name: "twitter:card",
      content: "summary_large_image",
    });
    upsertMeta('meta[name="twitter:title"]', {
      name: "twitter:title",
      content: fullTitle,
    });
    upsertMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: description,
    });
    upsertMeta('meta[name="twitter:image"]', {
      name: "twitter:image",
      content: resolvedOgImage,
    });

    // JSON-LD structured data
    document
      .querySelectorAll('script[type="application/ld+json"][data-goshift-seo="true"]')
      .forEach((el) => el.parentElement?.removeChild(el));

    if (jsonLd) {
      const items = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
      items.forEach((data) => {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.setAttribute("data-goshift-seo", "true");
        script.text = JSON.stringify(data);
        document.head.appendChild(script);
      });
    }
  }, [title, description, canonical, ogImage, type, noindex, jsonLd]);

  return null;
}
