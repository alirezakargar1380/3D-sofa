import type { Product } from 'src/types/product';

// All images are local files in public/ — never external image links.
// Replace placeholder.webp paths with real product photos when ready.
const PLACEHOLDER = '/assets/images/placeholder.webp';
const PRODUCTS_IMAGE = '/assets/products/';
const img = (name?: string) => PRODUCTS_IMAGE + name;
const gallery = (paths: string[]) => {
  return paths?.map((path) => PRODUCTS_IMAGE + path)
};

export const productCategories = ['همه', 'مدرن', 'کلاسیک', 'ال', 'راحتی'];

const defaultSpecs = (dims: string, fabric: string, weight: string) => [
  { label: 'ابعاد', value: dims },
  { label: 'جنس پارچه', value: fabric },
  { label: 'اسکلت', value: 'چوب راش گرجستان' },
  { label: 'نشیمن', value: 'فوم سرد ۳۵ کیلویی' },
  { label: 'پایه‌ها', value: 'چوب گردو' },
  { label: 'وزن', value: weight },
];

const reviews = (a: string, b: string) => [
  {
    id: 'r1', name: 'مریم احمدی', avatar: PLACEHOLDER, rating: 5, date: '۱۲ آذر ۱۴۰۵',
    text: a,
  },
  {
    id: 'r2', name: 'رضا کریمی', avatar: PLACEHOLDER, rating: 4.5, date: '۲۸ آبان ۱۴۰۵',
    text: b,
  },
];

export const products: Product[] = [
  {
    id: 'p1', slug: 'milano-3-seater',
    name: 'مبل 7 نفره مدل الوان', category: 'مدرن',
    fabric: 'بوکله کرم', price: 48900000, oldPrice: 61000000, rating: 4.9, reviews: 128,
    image: img('sofa-webp/alvan/cover-alvan.webp'),
    gallery: gallery([
      'sofa-webp/alvan/cover-alvan.webp',
      'sofa-webp/alvan/img_3633.webp',
      'sofa-webp/alvan/img_3634.webp',
      'sofa-webp/alvan/img_3635.webp',
      'sofa-webp/alvan/img_3636.webp',
      'sofa-webp/alvan/img_3637.webp',
      'sofa-webp/alvan/img_3638.webp',
      'sofa-webp/alvan/img_3639.webp',
    ]),
    badge: 'پرفروش',
    colors: ['#EFE6D8', '#7D8F69', '#B85C38', '#9AA0A6'],
    colorNames: ['بوکله کرم', 'سبز مریم‌گلی', 'سفالی', 'طوسی'],
    sizes: ['دونفره', 'سه‌نفره', 'چهارنفره'],
    description:
      'میلانو با فرم منحنی و پارچه بوکله لطیفش، قلب گرم نشیمن شماست. نشیمن عمیق، پشتی نرم و اسکلت چوب راش، راحتی و دوام را کنار هم آورده‌اند؛ انتخابی مینیمال که با هر دکوراسیونی هماهنگ می‌شود.',
    specs: defaultSpecs('۲۲۰ × ۹۵ × ۸۵ سانتی‌متر', 'بوکله', '۵۸ کیلوگرم'),
    reviewsList: reviews(
      'کیفیت پارچه و دوخت فوق‌العاده است، دقیقاً مثل عکس‌ها. نشیمنش خیلی راحته و مهمون‌ها همیشه ازش تعریف می‌کنن.',
      'تحویل سر وقت انجام شد و بسته‌بندی عالی بود. فقط ای کاش رنگ‌های بیشتری داشت.'
    ),
  },
  {
    id: 'p2',
    slug: 'oslo-2-seater',
    name: 'مبل 7 نفره مدل الوان بی',
    category: 'مدرن',
    fabric: 'مخمل سبز', price: 32500000, rating: 4.8, reviews: 86,
    image: img('sofa-webp/alvan-b/cover-alvan-b.webp'),
    gallery: gallery([
      'sofa-webp/alvan-b/cover-alvan-b.webp',
      'sofa-webp/alvan-b/img_2449.webp',
      'sofa-webp/alvan-b/img_2450.webp',
      'sofa-webp/alvan-b/img_2452.webp',
      'sofa-webp/alvan-b/img_2453.webp',
      'sofa-webp/alvan-b/img_2455.webp',
      'sofa-webp/alvan-b/img_2456.webp',
      'sofa-webp/alvan-b/img_2457.webp',
      'sofa-webp/alvan-b/img_2458.webp',
      'sofa-webp/alvan-b/img_2459.webp',
    ]),
    colors: ['#7D8F69', '#EFE6D8', '#57493B'],
    colorNames: ['مخمل سبز', 'کرم', 'قهوه‌ای'],
    sizes: ['تک‌نفره', 'دونفره', 'سه‌نفره'],
    description:
      'اسلو با خطوط ساده اسکاندیناوی و مخمل سبز عمیق، برای فضاهای کوچک و دنج ساخته شده است. پایه‌های چوبی بلند، حس سبکی و فضای باز به اتاق می‌دهند.',
    specs: defaultSpecs('۱۶۰ × ۹۰ × ۸۲ سانتی‌متر', 'مخمل', '۴۲ کیلوگرم'),
    reviewsList: reviews(
      'برای آپارتمان کوچیکمون عالیه، هم شیکه هم جاگیر نیست.',
      'رنگ سبزش توی نور طبیعی خیلی قشنگ‌تر از عکسه.'
    ),
  },
  {
    id: 'p3', slug: 'roma-corner',
    name: 'مبل لوتوس',
    category: 'ال',
    fabric: 'کتان سفالی',
    price: 64000000, oldPrice: 80000000, rating: 4.9, reviews: 64,
    image: img('sofa-webp/lotus-l-single-pouf/cover-lotus-l.webp'),
    gallery: gallery([
      'sofa-webp/lotus-l-single-pouf/cover-lotus-l.webp',
      'sofa-webp/lotus-l-single-pouf/img_3208.webp',
      'sofa-webp/lotus-l-single-pouf/img_3209.webp',
      'sofa-webp/lotus-l-single-pouf/img_3210.webp',
      'sofa-webp/lotus-l-single-pouf/img_3211.webp',
      'sofa-webp/lotus-l-single-pouf/img_3212.webp',
      'sofa-webp/lotus-l-single-pouf/img_3213.webp',
    ]),
    badge: '-۲۰٪',
    colors: ['#B85C38', '#EFE6D8', '#3A2E24'],
    colorNames: ['کتان سفالی', 'کرم', 'قهوه‌ای تیره'],
    sizes: ['ال کوچک', 'ال بزرگ'],
    description:
      'روما، مبل ال خانوادگی با شزلون کشیده برای لم دادن و دورهمی‌های طولانی. پارچه کتان تنفس‌پذیر و کوسن‌های پرقو، راحتی یک تخت را به نشیمن می‌آورند.',
    specs: defaultSpecs('۲۸۰ × ۱۷۰ × ۸۵ سانتی‌متر', 'کتان', '۸۴ کیلوگرم'),
    reviewsList: reviews(
      'خانواده پنج‌نفره‌مون بالاخره جا شدیم! شزلونش محشره.',
      'جنس کتانش خنکه و تابستون عرق نمی‌کنه، خیلی راضی‌ام.'
    ),
  },
  {
    id: 'p4', slug: 'kyoto-lounge',
    name: 'مبل مینیمال',
    category: 'راحتی',
    fabric: 'پارچه جو دوسر', price: 41000000, rating: 4.7, reviews: 52,
    image: img('sofa-webp/minimal-nice-wooden-arm/cover-minimal-nice.webp'),
    gallery: gallery([
      'sofa-webp/minimal-nice-wooden-arm/cover-minimal-nice.webp',
      'sofa-webp/minimal-nice-wooden-arm/img_2133.webp',
      'sofa-webp/minimal-nice-wooden-arm/img_2134.webp',
      'sofa-webp/minimal-nice-wooden-arm/img_2135.webp',
      'sofa-webp/minimal-nice-wooden-arm/img_2136.webp',
      'sofa-webp/minimal-nice-wooden-arm/img_2137.webp',
      'sofa-webp/minimal-nice-wooden-arm/img_2140.webp',
      'sofa-webp/minimal-nice-wooden-arm/img_2143.webp',
      'sofa-webp/minimal-nice-wooden-arm/img_2144.webp',
      'sofa-webp/minimal-nice-wooden-arm/img_2146.webp',

    ]),
    colors: ['#E5D9C8', '#A9BC96', '#B85C38'],
    colorNames: ['جو دوسر', 'سبز روشن', 'سفالی'],
    sizes: ['دونفره', 'سه‌نفره'],
    description:
      'کیوتو با الهام از مینیمالیسم ژاپنی؛ فرم گرد، ارتفاع کم و پارچه بافت‌دار جو دوسر. مبلی برای آرامش، کتاب خواندن و چای عصرگاهی.',
    specs: defaultSpecs('۱۹۰ × ۹۲ × ۷۸ سانتی‌متر', 'پارچه بافت‌دار', '۴۸ کیلوگرم'),
    reviewsList: reviews(
      'فرم گرد و نرمش حس آرامش عجیبی می‌ده، گوشه دنج خونه‌مون شده.',
      'پارچه‌اش لک رو خوب تحمل می‌کنه، با بچه کوچیک نجاتمون داده.'
    ),
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product, count = 6): Product[] {
  const sameCategory = products.filter(
    (item) => item.slug !== product.slug && item.category === product.category
  );
  const others = products.filter(
    (item) => item.slug !== product.slug && item.category !== product.category
  );
  return [...sameCategory, ...others].slice(0, count);
}
