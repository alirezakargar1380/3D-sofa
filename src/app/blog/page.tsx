import type { Metadata } from 'next';

import BlogListView from 'src/sections/blog/view/blog-list-view';

export const metadata: Metadata = {
  title: 'وبلاگ',
  description: 'مجله نستا؛ راهنمای خرید مبل، ایده‌های دکوراسیون و نکته‌های نگهداری.',
};

export default function Page() {
  return <BlogListView />;
}
