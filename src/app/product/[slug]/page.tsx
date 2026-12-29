import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getProductBySlug, products } from 'src/data/products';

import ProductDetailsView from 'src/sections/product/view/product-details-view';

// ----------------------------------------------------------------------

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'محصول یافت نشد' };
  return { title: product.name, description: product.description };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  return <ProductDetailsView product={product} />;
}
