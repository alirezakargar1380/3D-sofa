import type { Metadata } from 'next';

import CartView from 'src/sections/cart/view/cart-view';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: 'سبد خرید' };

export default function Page() {
  return <CartView />;
}
