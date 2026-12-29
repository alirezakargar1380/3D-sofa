export const paths = {
  home: '/',
  shop: '/shop',
  collections: '/shop',
  blog: {
    root: '/blog',
    details: (slug: string) => `/blog/${slug}`,
  },
  product: {
    details: (slug: string) => `/product/${slug}`,
  },
  cart: '/cart',
  account: '/account',
  about: '/#why-nesta',
};
