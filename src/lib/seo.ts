export const SITE_BASE_URL = "https://jsondoctor.ghanextech.com";

export interface PageSeoConfig {
  title: string;
  description: string;
  path: string;
  indexable?: boolean;
  breadcrumbs?: Array<{ name: string; path: string }>;
  appSchema?: {
    name: string;
    description: string;
    category: string;
  };
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(url: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", url);
}

function upsertDynamicJsonLd(config: PageSeoConfig, canonicalUrl: string) {
  const id = "json-doctor-dynamic-schema";
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement("script");
    script.id = id;
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }

  const graph: Array<Record<string, unknown>> = [];

  if (config.breadcrumbs && config.breadcrumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: config.breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: `${SITE_BASE_URL}${crumb.path}`,
      })),
    });
  }

  if (config.appSchema) {
    graph.push({
      "@type": "WebApplication",
      name: config.appSchema.name,
      description: config.appSchema.description,
      url: canonicalUrl,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      publisher: {
        "@type": "Organization",
        name: "Ghanex Tech",
        url: "https://ghanextech.com/",
      },
    });
  }

  script.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  });
}

export function applyPageSeo(config: PageSeoConfig) {
  const normalizedPath = config.path.startsWith("/")
    ? config.path
    : `/${config.path}`;
  const canonicalUrl = `${SITE_BASE_URL}${normalizedPath}`;
  const robotsValue = config.indexable === false ? "noindex, follow" : "index, follow";

  document.title = config.title;
  upsertMeta("name", "description", config.description);
  upsertMeta("name", "robots", robotsValue);
  upsertCanonical(canonicalUrl);

  upsertMeta("property", "og:title", config.title);
  upsertMeta("property", "og:description", config.description);
  upsertMeta("property", "og:url", canonicalUrl);

  upsertMeta("name", "twitter:title", config.title);
  upsertMeta("name", "twitter:description", config.description);

  upsertDynamicJsonLd(config, canonicalUrl);
}
