import type { Metadata } from 'next';

import ShopView from 'src/sections/shop/view/shop-view';

// ----------------------------------------------------------------------

export const metadata: Metadata = {
  title: 'فروشگاه',
  description: 'خرید مبل مدرن، کلاسیک، ال و راحتی با پارچه و ابعاد دلخواه از فروشگاه نستا.',
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  return <ShopView initialCategory={category} />;
}
