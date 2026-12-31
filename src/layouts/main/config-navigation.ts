import { paths } from 'src/routes/paths';

export const navItems = [
  { title: 'خانه', path: paths.home },
  { title: 'فروشگاه', path: paths.shop },
  // { title: 'کالکشن‌ها', path: paths.collections },
  { title: 'وبلاگ', path: paths.blog.root },
  { title: 'درباره ما', path: paths.about },
];

export const bottomNavItems = [
  { title: 'خانه', path: paths.home, icon: 'solar:home-2-linear' },
  { title: 'فروشگاه', path: paths.shop, icon: 'solar:sofa-linear' },
  { title: 'وبلاگ', path: paths.blog.root, icon: 'solar:notebook-linear' },
  { title: 'سبد خرید', path: paths.cart, icon: 'solar:bag-3-linear' },
  { title: 'حساب من', path: paths.account, icon: 'solar:user-circle-linear' },
];
