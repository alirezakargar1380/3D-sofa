import type { Product } from 'src/types/product';

// All images are local files in public/ — never external image links.
// Replace placeholder.webp paths with real product photos when ready.
const PLACEHOLDER = '/assets/images/placeholder.webp';
const img = () => PLACEHOLDER;
const gallery = () => [PLACEHOLDER, PLACEHOLDER, PLACEHOLDER, PLACEHOLDER];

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
    id: 'p1', slug: 'milano-3-seater', name: 'مبل سه‌نفره میلانو', category: 'مدرن',
    fabric: 'بوکله کرم', price: 48900000, oldPrice: 61000000, rating: 4.9, reviews: 128,
    image: img(), gallery: gallery(), badge: 'پرفروش',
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
    id: 'p2', slug: 'oslo-2-seater', name: 'مبل دونفره اسلو', category: 'مدرن',
    fabric: 'مخمل سبز', price: 32500000, rating: 4.8, reviews: 86,
    image: img(), gallery: gallery(),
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
    id: 'p3', slug: 'roma-corner', name: 'مبل ال روما', category: 'ال',
    fabric: 'کتان سفالی', price: 64000000, oldPrice: 80000000, rating: 4.9, reviews: 64,
    image: img(), gallery: gallery(), badge: '-۲۰٪',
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
    id: 'p4', slug: 'kyoto-lounge', name: 'مبل راحتی کیوتو', category: 'راحتی',
    fabric: 'پارچه جو دوسر', price: 41000000, rating: 4.7, reviews: 52,
    image: img(), gallery: gallery(),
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
  },
  {
    id: 'p5', slug: 'paris-classic', name: 'مبل کلاسیک پاریس', category: 'کلاسیک',
    fabric: 'مخمل کرم', price: 72500000, rating: 4.8, reviews: 41,
    image: img(), gallery: gallery(), badge: 'جدید',
    colors: ['#EFE6D8', '#8A6D4F', '#5C6E4C'],
    colorNames: ['مخمل کرم', 'طلایی', 'سبز تیره'],
    sizes: ['سه‌نفره', 'ست هفت‌نفره'],
    description:
      'پاریس با لمسه‌کاری دستی، دسته‌های منحنی و پایه‌های خراطی‌شده، شکوه کلاسیک را به پذیرایی شما می‌آورد؛ ساخته‌شده برای سال‌ها مهمانی.',
    specs: defaultSpecs('۲۳۰ × ۱۰۰ × ۹۵ سانتی‌متر', 'مخمل', '۷۲ کیلوگرم'),
    reviewsList: reviews(
      'لمسه‌کاریش کار دست معلومه، پذیرایی‌مون رو متحول کرد.',
      'سنگین و محکمه، حس مبل‌های قدیمی باکیفیت رو می‌ده.'
    ),
  },
  {
    id: 'p6', slug: 'venice-corner', name: 'مبل ال ونیز', category: 'ال',
    fabric: 'بوکله سفید', price: 58900000, oldPrice: 69000000, rating: 4.6, reviews: 37,
    image: img(), gallery: gallery(),
    colors: ['#F5EFE6', '#CBB99F', '#7D8F69'],
    colorNames: ['بوکله سفید', 'بژ', 'سبز مریم‌گلی'],
    sizes: ['ال کوچک', 'ال بزرگ'],
    description:
      'ونیز، ال مینیمال با بوکله سفید و فرم ابرمانند؛ انتخابی روشن و لطیف برای نشیمن‌های مدرن که نور را دوبرابر می‌کند.',
    specs: defaultSpecs('۲۶۰ × ۱۶۰ × ۸۰ سانتی‌متر', 'بوکله', '۷۶ کیلوگرم'),
    reviewsList: reviews(
      'سفیدیش خونه رو خیلی روشن‌تر نشون می‌ده، عاشقشم.',
      'نرم و ابریه، فقط برای نگهداری سفیدش باید مراقب بود.'
    ),
  },
  {
    id: 'p7', slug: 'berlin-modern', name: 'مبل مدرن برلین', category: 'مدرن',
    fabric: 'پارچه طوسی', price: 36700000, rating: 4.5, reviews: 73,
    image: img(), gallery: gallery(),
    colors: ['#9AA0A6', '#3A2E24', '#B85C38'],
    colorNames: ['طوسی', 'زغالی', 'سفالی'],
    sizes: ['دونفره', 'سه‌نفره', 'چهارنفره'],
    description:
      'برلین با خطوط صاف و هندسی، برای دفتر کار و نشیمن‌های مینیمال طراحی شده است؛ مقاوم، کاربردی و بدون حاشیه.',
    specs: defaultSpecs('۲۱۰ × ۹۰ × ۸۴ سانتی‌متر', 'پارچه مقاوم', '۵۴ کیلوگرم'),
    reviewsList: reviews(
      'برای دفتر کارمون خریدیم، هم رسمیه هم راحت.',
      'پارچه‌اش ضد لکه واقعاً کار می‌کنه.'
    ),
  },
  {
    id: 'p8', slug: 'shiraz-relax', name: 'مبل راحتی شیراز', category: 'راحتی',
    fabric: 'کتان بژ', price: 29800000, oldPrice: 35000000, rating: 4.7, reviews: 95,
    image: img(), gallery: gallery(), badge: '-۱۵٪',
    colors: ['#E5D9C8', '#B85C38', '#7D8F69'],
    colorNames: ['کتان بژ', 'سفالی', 'سبز'],
    sizes: ['تک‌نفره', 'دونفره'],
    description:
      'شیراز، راحتی صمیمی با کتان بژ و کوسن‌های بزرگ پر؛ مبلی برای عصرهای طولانی، فیلم دیدن و چرت‌های کوتاه.',
    specs: defaultSpecs('۱۵۰ × ۹۵ × ۸۸ سانتی‌متر', 'کتان', '۳۹ کیلوگرم'),
    reviewsList: reviews(
      'قیمتش نسبت به کیفیتش فوق‌العاده‌ست.',
      'کوسن‌هاش خیلی نرمن، دیگه از روش بلند نمی‌شم!'
    ),
  },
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
