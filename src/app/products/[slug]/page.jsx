// src/app/products/[slug]/page.jsx

import { Suspense } from "react";
import { notFound } from "next/navigation";
import { products } from "@/lib/data.js";
import ProductDetailView from "@/components/ProductDetailView";
import CategoryPageView from "@/components/CategoryPageView";
import AutoDeflashingTelangana from "@/components/product-pages/AutoDeflashingTelangana";
import AutomaticJharkhand from "@/components/product-pages/AutomaticJharkhand";
import AutoDeflashingUttarPradesh from "@/components/product-pages/AutoDeflashingUttarPradesh";
import AutomaticUttarakhand from "@/components/product-pages/AutomaticUttarakhand";
import AutomaticTelangana from "@/components/product-pages/AutomaticTelangana";
import AutomaticUttarPradesh from "@/components/product-pages/AutomaticUttarPradesh";
import PlasticUttarakhand from "@/components/product-pages/PlasticUttarakhand";
import PlasticPunjab from "@/components/product-pages/PlasticPunjab";
import PlasticJharkhand from "@/components/product-pages/PlasticJharkhand";
import PlasticUttarPradesh from "@/components/product-pages/PlasticUttarPradesh";
import PlasticTelangana from "@/components/product-pages/PlasticTelangana";

const SITE_URL = "https://www.blowmouldmachinemanufacturer.com";

// Products whose page is a hand-written layout instead of the data-driven view.
// SEO still comes from the product's `seo` entry in data.js.
const customProductPages = {
  "auto-deflashing-blow-moulding-machine-manufacturer-in-telangana":
    AutoDeflashingTelangana,
  "automatic-blow-moulding-machine-manufacturer-in-jharkhand":
    AutomaticJharkhand,
  "auto-deflashing-blow-moulding-machine-manufacturer-in-uttar-pradesh":
    AutoDeflashingUttarPradesh,
  "automatic-blow-moulding-machine-manufacturer-in-uttarakhand":
    AutomaticUttarakhand,
  "automatic-blow-moulding-machine-manufacturer-in-telangana":
    AutomaticTelangana,
  "automatic-blow-moulding-machine-manufacturer-in-uttar-pradesh":
    AutomaticUttarPradesh,
  "plastic-blow-moulding-machine-manufacturer-in-uttarakhand":
    PlasticUttarakhand,
  "plastic-blow-moulding-machine-manufacturer-in-punjab": PlasticPunjab,
  "plastic-blow-moulding-machine-manufacturer-in-jharkhand": PlasticJharkhand,
  "plastic-blow-moulding-machine-manufacturer-in-uttar-pradesh":
    PlasticUttarPradesh,
  "plastic-blow-moulding-machine-manufacturer-in-telangana": PlasticTelangana,
};

const getCleanSlug = (slug = "") => {
  try {
    return decodeURIComponent(String(slug))
      .trim()
      .replace(/^\/+|\/+$/g, "");
  } catch {
    return String(slug)
      .trim()
      .replace(/^\/+|\/+$/g, "");
  }
};

const getProductBySlug = (slug) => {
  const targetSlug = getCleanSlug(slug);
  return products.find((product) => getCleanSlug(product.slug) === targetSlug);
};

export async function generateStaticParams() {
  if (!Array.isArray(products)) return [];

  return products
    .filter((product) => product?.slug)
    .map((product) => ({
      slug: getCleanSlug(product.slug),
    }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const product = getProductBySlug(resolvedParams?.slug);

  if (!product) {
    return {
      title: "Product Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const seo = product.seo || {};

  const title =
    typeof seo.title === "string" && seo.title.trim()
      ? seo.title.trim()
      : product.name || "Product";

  const description =
    typeof seo.description === "string" && seo.description.trim()
      ? seo.description.trim()
      : `Explore ${product.name || "this product"} from Faith Engineering Works. Contact us for product details and pricing.`;

  const keywords = Array.isArray(seo.keywords)
    ? seo.keywords.filter(
        (keyword) => typeof keyword === "string" && keyword.trim(),
      )
    : [];

  const canonical = new URL(
    `/products/${getCleanSlug(product.slug)}`,
    SITE_URL,
  ).toString();

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical,
    },
  };
}

// FAQPage schema from any "faq" block in the product's description
const getFaqSchema = (product) => {
  const blocks = Array.isArray(product?.data?.descriptionData)
    ? product.data.descriptionData
    : [];
  const items = blocks
    .filter((block) => block?.type === "faq" && Array.isArray(block.items))
    .flatMap((block) => block.items)
    .filter((faq) => faq?.question && faq?.answer);

  if (items.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: String(faq.question)
        .replace(/^Q\d+\.\s*/i, "")
        .trim(),
      acceptedAnswer: {
        "@type": "Answer",
        text: String(faq.answer).trim(),
      },
    })),
  };
};

async function ProductContent({ paramsPromise }) {
  const resolvedParams = await paramsPromise;
  const product = getProductBySlug(resolvedParams?.slug);

  if (!product) notFound();

  const CustomPage = customProductPages[getCleanSlug(product.slug)];
  if (CustomPage) return <CustomPage product={product} />;

  const faqSchema = getFaqSchema(product);

  return (
    <>
      {faqSchema && (
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD schema
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
          }}
        />
      )}
      {product.pageType === "category" ? (
        <CategoryPageView product={product} allProducts={products} />
      ) : (
        <ProductDetailView product={product} />
      )}
    </>
  );
}

export default function ProductPage({ params }) {
  return (
    <main className="min-h-screen bg-white">
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl animate-pulse px-4 py-10 text-gray-400 sm:px-6 lg:px-8">
            Loading product details...
          </div>
        }
      >
        <ProductContent paramsPromise={params} />
      </Suspense>
    </main>
  );
}
