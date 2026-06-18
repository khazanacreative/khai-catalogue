import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  schema?: Record<string, any>;
}

export default function SEO({
  title,
  description,
  keywords,
  image = "/khai-logo.jpg",
  url = window.location.href,
  type = "website",
  schema,
}: SEOProps) {
  useEffect(() => {
    // 1. Update Title
    document.title = title;

    // Helper to get or create a meta tag
    const setMetaTag = (attributeName: string, attributeValue: string, content: string) => {
      let element = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attributeName, attributeValue);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    // 2. Standard Meta Tags
    setMetaTag("name", "description", description);
    
    const defaultKeywords = "khai apparel, khai catalogue, apparel anak muda, sporty casual, pakaian olahraga, brand lokal, sidoarjo, surabaya, jersey premium, kaos kaki sporty, jaket parasit, tas sepatu, sandal selop, fashion anak muda, local brand indonesia, athleisure indonesia";
    const combinedKeywords = keywords ? `${keywords}, ${defaultKeywords}` : defaultKeywords;
    setMetaTag("name", "keywords", combinedKeywords);

    // 3. Open Graph Tags
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:image", image.startsWith("http") ? image : `${window.location.origin}${image}`);
    setMetaTag("property", "og:url", url);
    setMetaTag("property", "og:type", type);

    // 4. Twitter Tags
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", description);
    setMetaTag("name", "twitter:image", image.startsWith("http") ? image : `${window.location.origin}${image}`);
    setMetaTag("name", "twitter:card", "summary_large_image");

    // 5. JSON-LD Structured Data
    let scriptElement = document.getElementById("seo-schema-jsonld") as HTMLScriptElement;
    if (schema) {
      if (!scriptElement) {
        scriptElement = document.createElement("script");
        scriptElement.id = "seo-schema-jsonld";
        scriptElement.type = "application/ld+json";
        document.head.appendChild(scriptElement);
      }
      scriptElement.textContent = JSON.stringify(schema);
    } else {
      if (scriptElement) {
        scriptElement.remove();
      }
    }

    // Cleanup script on unmount if it was added specifically for this page
    return () => {
      if (!schema && scriptElement) {
        scriptElement.remove();
      }
    };
  }, [title, description, keywords, image, url, type, schema]);

  return null;
}
