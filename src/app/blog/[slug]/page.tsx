import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { blogPosts } from 'src/data/blog';
import BlogDetailsView from 'src/sections/blog/view/blog-details-view';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return { title: 'مقاله یافت نشد' };
  return { title: post.title, description: post.excerpt };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  return <BlogDetailsView post={post} />;
}
