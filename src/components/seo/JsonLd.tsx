export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function productJsonLd(product: {
  name: string;
  description: string;
  price: string | number;
  images?: { url: string }[];
  brand?: string;
  sku?: string;
  category?: { name: string };
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images?.map((img) => img.url) || [],
    brand: product.brand
      ? { "@type": "Brand", name: product.brand }
      : undefined,
    sku: product.sku,
    category: product.category?.name,
    offers: {
      "@type": "Offer",
      price: String(product.price),
      priceCurrency: "PKR",
      availability: "https://schema.org/InStock",
    },
  };
}
