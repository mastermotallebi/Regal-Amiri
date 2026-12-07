import type { CategoryId } from './categories';

import rackDoubleGoldImg from '../assets/images/product_rack_double_gold_1796632402026.jpg';
import mannequinLinenImg from '../assets/images/product_mannequin_linen_1796632402915.jpg';
import mirrorArchedImg from '../assets/images/product_mirror_arched_1796632401746.jpg';
import poufVelvetImg from '../assets/images/product_pouf_velvet_1796632403299.jpg';
import hangersWoodBrassImg from '../assets/images/product_hangers_wood_brass_1796632403326.jpg';
import rackWallMountSvg from '../assets/images/product_rack_wall_mount.svg';
import rackRollingShelfSvg from '../assets/images/product_rack_rolling_shelf.svg';
import mannequinTailorBlackSvg from '../assets/images/product_mannequin_tailor_black.svg';
import mirrorLedFrameSvg from '../assets/images/product_mirror_led_frame.svg';
import displayConsoleSvg from '../assets/images/product_display_console.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'regal-rack-double-gold',
    title: 'رگال لباس دوطبقه ایستاده مدل امیری پلاس (نمونه)',
    englishModel: 'REGAL AMIRI Double-Bar A1',
    brandName: 'رگال امیری',
    categoryId: 'racks',
    categoryLabel: 'رگال لباس',
    image: rackDoubleGoldImg,
    gallery: [rackDoubleGoldImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'طراحی شاخص',
    bestSellerRank: 1,
    shortDescription:
      'رگال دو ردیفه با اسکلت پروفیل فلزی مقاوم و میله آویز برنجی مناسب مزون، بوتیک و اتاق لباس.',
    fullDescription:
      'این محصول به‌عنوان نمونه طراحی رگال‌های دوطبقه رگال امیری معرفی شده است. ترکیب بدنه فلزی با پوشش رنگ کوره‌ای و میله آویز طلایی، فضای آویز مضاعفی را برای چیدمان کت، مانتو و پیراهن بدون اشغال عرض زیاد فروشگاه فراهم می‌کند. مشخصات و قیمت درج‌شده نمایشی است.',
    variants: [
      {
        id: 'rack-double-black-120',
        label: 'مشکی و طلایی · عرض ۱۲۰ سانتی‌متر',
        colorName: 'مشکی مات و برنجی',
        colorHex: '#1f1e1c',
        optionGroupLabel: 'ابعاد نمونه (عرض × ارتفاع)',
        optionValue: '۱۲۰ × ۱۶۰ سانتی‌متر',
        price: 4850000,
        originalPrice: 5400000,
        stock: 8,
        image: rackDoubleGoldImg,
      },
      {
        id: 'rack-double-gold-150',
        label: 'طلایی کامل · عرض ۱۵۰ سانتی‌متر',
        colorName: 'طلایی برس‌خورده',
        colorHex: '#b88934',
        optionGroupLabel: 'ابعاد نمونه (عرض × ارتفاع)',
        optionValue: '۱۵۰ × ۱۷۰ سانتی‌متر',
        price: 5650000,
        originalPrice: 6200000,
        stock: 5,
        image: rackDoubleGoldImg,
      },
      {
        id: 'rack-double-white-150',
        label: 'سفید مات · عرض ۱۵۰ سانتی‌متر',
        colorName: 'سفید الکتروستاتیک',
        colorHex: '#e7e2d8',
        optionGroupLabel: 'ابعاد نمونه (عرض × ارتفاع)',
        optionValue: '۱۵۰ × ۱۷۰ سانتی‌متر',
        price: 5300000,
        stock: 0,
        image: rackDoubleGoldImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'رگال ایستاده دوطبقه (مشخصات نمونه)' },
      { label: 'جنس بدنه', value: 'پروفیل فولادی صنعتی با پوشش رنگ کوره‌ای الکترواستاتیک' },
      { label: 'جنس میله آویز', value: 'لوله آبکاری برنجی مقاوم در برابر سایش چوب‌لباسی' },
      { label: 'ابعاد پیشنهادی', value: 'عرض ۱۲۰ یا ۱۵۰ سانتی‌متر · عمق ۵۰ · ارتفاع ۱۶۰ تا ۱۷۰ سانتی‌متر' },
      { label: 'فضای کاربرد', value: 'بوتیک پوشاک، مزون لباس و اتاق خواب منزل' },
    ],
    faqs: [
      {
        question: 'آیا امکان جابه‌جایی آسان این رگال وجود دارد؟',
        answer:
          'در این طراحی پایه استاندارد مجهز به لقمه‌های تراز کف است تا روی سنگ، سرامیک یا پارکت بدون لغزش بایستد.',
      },
      {
        question: 'تفاوت عرض ۱۲۰ و ۱۵۰ سانتی‌متر در چیدمان چیست؟',
        answer:
          'مدل ۱۲۰ سانتی‌متری برای اتاق‌های منزل و گوشه‌های مزون مناسب‌تر است و مدل ۱۵۰ سانتی‌متری ظرفیت بالاتری برای ویترین و سالن فروش دارد.',
      },
    ],
  },
  {
    id: 'regal-mannequin-linen',
    title: 'مانکن نیم‌تنه مزونی روکش کتان پایه سه‌شاخه چوبی (نمونه)',
    englishModel: 'REGAL AMIRI Linen Bust M1',
    brandName: 'رگال امیری',
    categoryId: 'mannequins',
    categoryLabel: 'مانکن نمایش لباس',
    image: mannequinLinenImg,
    gallery: [mannequinLinenImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'مانکن نمایش لباس و مولاژ با روکش پارچه کتان طبیعی، درپوش برنجی گردن و پایه چوب گردو.',
    fullDescription:
      'مانکن نیم‌تنه روکش کتان گزینه‌ای شیک برای نمایش مانتو، کت و لباس‌های مزونی در ویترین و عکاسی پوشاک است. بدنه فوم فشرده قابلیت سوزن‌خوردن دارد و میله مرکزی امکان تنظیم ارتفاع را فراهم می‌کند. اطلاعات و قیمت به‌عنوان نمونه ثبت شده است.',
    variants: [
      {
        id: 'mann-linen-38',
        label: 'کتان کرم · سایز ۳۸',
        colorName: 'کتان کرم طبیعی',
        colorHex: '#e6dcc8',
        optionGroupLabel: 'سایز و پایه نمونه',
        optionValue: 'سایز ۳۸ · پایه چوبی',
        price: 3950000,
        originalPrice: 4400000,
        stock: 10,
        image: mannequinLinenImg,
      },
      {
        id: 'mann-linen-40',
        label: 'کتان کرم · سایز ۴۰',
        colorName: 'کتان کرم طبیعی',
        colorHex: '#d8cbb2',
        optionGroupLabel: 'سایز و پایه نمونه',
        optionValue: 'سایز ۴۰ · پایه چوبی',
        price: 4150000,
        stock: 6,
        image: mannequinLinenImg,
      },
    ],
    specs: [
      { label: 'روکش بدنه', value: 'پارچه کتان بافت‌دار (نمونه)' },
      { label: 'جنس پایه', value: 'سه‌پایه چوب گردو با اتصال فلزی مرکزی' },
      { label: 'قابلیت تنظیم ارتفاع', value: 'بازه ۱۴۰ تا ۱۷۵ سانتی‌متر' },
      { label: 'کاربرد', value: 'ویترین بوتیک، مزون خیاطی و عکاسی کالکشن' },
    ],
    faqs: [
      {
        question: 'آیا بدنه مانکن قابلیت سوزن‌خوردن برای طراحی مولاژ دارد؟',
        answer: 'بله، در مشخصات نمونه این مدل لایه رویی برای زدن سوزن ته‌گرد روی الگو طراحی شده است.',
      },
    ],
  },
  {
    id: 'regal-mirror-arched',
    title: 'آینه قدی قوسی ایستاده قاب برنجی مدل ونیز (نمونه)',
    englishModel: 'REGAL AMIRI Arch Mirror V1',
    brandName: 'رگال امیری',
    categoryId: 'mirrors',
    categoryLabel: 'آینه قدی و مزون',
    image: mirrorArchedImg,
    gallery: [mirrorArchedImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'آینه قدی تمام‌قد با تاج قوسی، فریم باریک فلزی و پایه نگهدارنده تاشو مناسب اتاق پرو.',
    fullDescription:
      'طراحی قوسی آینه قدی با قاب ظریف فلزی جلوه‌ای معماری به اتاق پرو مزون‌ها و فضای دکوراسیون منزل می‌بخشد. پایه پشتی تاشو امکان استفاده به‌صورت ایستاده یا تکیه به دیوار را می‌دهد. مقادیر درج‌شده به‌صورت نمونه است.',
    variants: [
      {
        id: 'mirror-arch-gold-175',
        label: 'طلایی برس‌خورده · ۱۷۵×۶۵ سانتی‌متر',
        colorName: 'طلایی برس‌خورده',
        colorHex: '#b98b36',
        optionGroupLabel: 'ابعاد قاب نمونه',
        optionValue: '۱۷۵ × ۶۵ سانتی‌متر',
        price: 5900000,
        originalPrice: 6600000,
        stock: 7,
        image: mirrorArchedImg,
      },
      {
        id: 'mirror-arch-black-185',
        label: 'مشکی مات · ۱۸۵×۷۵ سانتی‌متر',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'ابعاد قاب نمونه',
        optionValue: '۱۸۵ × ۷۵ سانتی‌متر',
        price: 6450000,
        stock: 4,
        image: mirrorArchedImg,
      },
    ],
    specs: [
      { label: 'نوع شیشه', value: 'آینه شفاف سوپرکلیر ۴ میلی‌متر (مشخصات نمونه)' },
      { label: 'جنس فریم', value: 'پروفیل آلومینیوم یا آهن آبکاری‌شده' },
      { label: 'نحوه استقرار', value: 'پایه تاشو ایستاده + قلاب نصب دیواری' },
      { label: 'پشت‌بندی ایمنی', value: 'لایه محافظ MDF برای استحکام بیشتر' },
    ],
    faqs: [
      {
        question: 'آیا می‌توان این آینه را به دیوار نیز نصب کرد؟',
        answer: 'بله، پایه پشتی قابل جمع‌شدن است و امکان تکیه یا نصب روی دیوار در طراحی نمونه پیش‌بینی شده است.',
      },
    ],
  },
  {
    id: 'regal-pouf-boucle',
    title: 'پاف گرد اتاق پرو روکش بوکله پایه طلایی (نمونه)',
    englishModel: 'REGAL AMIRI Boucle Pouf P1',
    brandName: 'رگال امیری',
    categoryId: 'poufs',
    categoryLabel: 'پاف و چیدمان فروشگاهی',
    image: poufVelvetImg,
    gallery: [poufVelvetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'پاف استوانه‌ای با پارچه بوکله بافت‌دار، نشیمن اسفنج فشرده و نوار پایه استیل طلایی.',
    fullDescription:
      'پاف اتاق پرو مکمل ضروری کنار آینه قدی در مزون‌ها، فروشگاه‌های کفش و اتاق لباس منزل است. فرم استوانه‌ای بدون لبه تیز و پایه فلزی هم‌سطح، نظم بصری محیط را حفظ می‌کند. اطلاعات کالا جهت پیش‌نمایش است.',
    variants: [
      {
        id: 'pouf-cream-45',
        label: 'کرم بوکله · قطر ۴۵ سانتی‌متر',
        colorName: 'کرم بوکله',
        colorHex: '#ebe4d6',
        optionGroupLabel: 'سایز نمونه',
        optionValue: 'قطر ۴۵ × ارتفاع ۴۲ سانتی‌متر',
        price: 2450000,
        originalPrice: 2800000,
        stock: 14,
        image: poufVelvetImg,
      },
      {
        id: 'pouf-charcoal-55',
        label: 'نوک‌مدادی مخمل · قطر ۵۵ سانتی‌متر',
        colorName: 'نوک‌مدادی مخمل',
        colorHex: '#3f3f46',
        optionGroupLabel: 'سایز نمونه',
        optionValue: 'قطر ۵۵ × ارتفاع ۴۲ سانتی‌متر',
        price: 2950000,
        stock: 9,
        image: poufVelvetImg,
      },
    ],
    specs: [
      { label: 'جنس روکش', value: 'پارچه بوکله یا مخمل مبلی (نمونه)' },
      { label: 'فوم داخلی', value: 'اسفنج سرد ۳۰ کیلویی با حفظ فرم نشیمن' },
      { label: 'نوار پایه', value: 'رینگ استیل رنگ ثابت طلایی برس‌خورده' },
    ],
    faqs: [
      {
        question: 'چه قطری برای اتاق پروهای کوچک‌تر مناسب است؟',
        answer: 'قطر ۴۵ سانتی‌متر برای اتاق پروهای استاندارد مزون فضای کافی برای نشستن و باز شدن درب باقی می‌گذارد.',
      },
    ],
  },
  {
    id: 'regal-hangers-walnut',
    title: 'ست چوب‌لباسی چوب گردو و قلاب برنجی — بسته ۵ عددی (نمونه)',
    englishModel: 'REGAL AMIRI Walnut Hangers',
    brandName: 'رگال امیری',
    categoryId: 'hangers',
    categoryLabel: 'چوب‌لباسی',
    image: hangersWoodBrassImg,
    gallery: [hangersWoodBrassImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'چوب‌لباسی ارگونومیک پهن‌شانه با قلاب چرخان ۳۶۰ درجه برنجی مناسب کت، پالتو و مانتو.',
    fullDescription:
      'چوب‌لباسی‌های چوبی با طراحی شانه آناتومیک از افتادگی سرشانه کت و پالتو روی رگال جلوگیری می‌کنند و هماهنگی بصری یکدستی روی رگال‌های فروشگاه می‌سازند. بسته‌بندی و قیمت نمونه هستند.',
    variants: [
      {
        id: 'hanger-walnut-5',
        label: 'قهوه‌ای گردویی · بسته ۵ عددی',
        colorName: 'گردویی تیره',
        colorHex: '#5c3f28',
        optionGroupLabel: 'تعداد بسته نمونه',
        optionValue: 'بسته ۵ عددی · عرض ۴۴ سانتی‌متر',
        price: 980000,
        originalPrice: 1150000,
        stock: 22,
        image: hangersWoodBrassImg,
      },
      {
        id: 'hanger-natural-10',
        label: 'چوب راش روشن · بسته ۱۰ عددی',
        colorName: 'چوب راش طبیعی',
        colorHex: '#b89468',
        optionGroupLabel: 'تعداد بسته نمونه',
        optionValue: 'بسته ۱۰ عددی · عرض ۴۲ سانتی‌متر',
        price: 1790000,
        stock: 15,
        image: hangersWoodBrassImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'چوب طبیعی فرآوری‌شده با روکش مات محافظ (نمونه)' },
      { label: 'نوع قلاب', value: 'فلزی رنگ برنجی با چرخش ۳۶۰ درجه' },
      { label: 'عرض سرشانه', value: '۴۲ تا ۴۴ سانتی‌متر مناسب لباس‌های زمستانی و رسمی' },
      { label: 'کاربرد', value: 'چیدمان یکدست رگال بوتیک و کمد دیواری منزل' },
    ],
    faqs: [
      {
        question: 'آیا سطح چوب باعث کشیده‌شدن بافت لباس‌های ظریف می‌شود؟',
        answer: 'در طراحی نمونه تمام لبه‌ها سمباده‌کاری و با پوشش مات صاف پوشانده شده‌اند.',
      },
    ],
  },
  {
    id: 'regal-rack-wall-shelf',
    title: 'رگال دیواری طبقه چوبی مدل مزون (نمونه)',
    englishModel: 'REGAL AMIRI Wall Rail W2',
    brandName: 'رگال امیری',
    categoryId: 'racks',
    categoryLabel: 'رگال لباس',
    image: rackWallMountSvg,
    gallery: [rackWallMountSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'رگال دیواری کم‌جا با طبقه بالایی چوب گردو برای قرارگیری کیف، کفش و جعبه.',
    fullDescription:
      'رگال دیواری طبقه‌دار با آزادسازی کامل فضای کف زمین، بهترین گزینه برای فروشگاه‌های دارای دیوار طولی و اتاق‌های جمع‌وجور است. مشخصات و ابعاد به‌صورت نمونه درج شده‌اند.',
    variants: [
      {
        id: 'wall-rack-120',
        label: 'پایه مشکی و میله طلایی · ۱۲۰ سانتی‌متر',
        colorName: 'مشکی و برنجی',
        colorHex: '#27272a',
        optionGroupLabel: 'طول رگال نمونه',
        optionValue: 'طول ۱۲۰ · عمق ۳۰ سانتی‌متر',
        price: 3150000,
        originalPrice: 3500000,
        stock: 9,
        image: rackWallMountSvg,
      },
      {
        id: 'wall-rack-180',
        label: 'پایه مشکی و میله طلایی · ۱۸۰ سانتی‌متر',
        colorName: 'مشکی و برنجی',
        colorHex: '#18181b',
        optionGroupLabel: 'طول رگال نمونه',
        optionValue: 'طول ۱۸۰ · عمق ۳۰ سانتی‌متر',
        price: 3890000,
        stock: 5,
        image: rackWallMountSvg,
      },
    ],
    specs: [
      { label: 'نوع نصب', value: 'نصب دیواری با پیچ و رول‌پلاک تقویت‌شده (نمونه)' },
      { label: 'جنس طبقه بالا', value: 'چوب طبیعی یا روکش گردو با ضخامت ۱۸ میلی‌متر' },
      { label: 'فاصله از دیوار', value: '۳۰ سانتی‌متر استاندارد برخورد نکردن آویز با دیوار' },
    ],
    faqs: [
      {
        question: 'روی چه دیوارهایی قابلیت نصب دارد؟',
        answer: 'برای دیوارهای آجری و بتنی استاندارد مناسب است؛ برای دیوارهای گچی سبک باید از رول‌پلاک مخصوص استفاده شود.',
      },
    ],
  },
  {
    id: 'regal-rack-rolling',
    title: 'رگال چرخ‌دار بوتیکی با کفه چوب بلوط (نمونه)',
    englishModel: 'REGAL AMIRI Mobile Rack R3',
    brandName: 'رگال امیری',
    categoryId: 'racks',
    categoryLabel: 'رگال لباس',
    image: rackRollingShelfSvg,
    gallery: [rackRollingShelfSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'رگال متحرک دارای چرخ‌های ترمزدار بی‌صدا و طبقه پایینی چوبی برای چیدمان کفش و باکس.',
    fullDescription:
      'رگال چرخ‌دار برای تولیدی‌های پوشاک، تغییر سریع دکور مزون و چیدمان پویای فروشگاه طراحی شده است. میله بالایی دارای برآمدگی دو طرف برای آویز کیف یا شال است. جزئیات نمونه است.',
    variants: [
      {
        id: 'rolling-rack-std',
        label: 'مشکی مات و برنجی · عرض ۱۳۰ سانتی‌متر',
        colorName: 'مشکی مات و برنجی',
        colorHex: '#18181b',
        optionGroupLabel: 'ابعاد نمونه',
        optionValue: '۱۳۰ × ۱۵۵ سانتی‌متر · ۴ چرخ ترمزدار',
        price: 4250000,
        originalPrice: 4700000,
        stock: 11,
        image: rackRollingShelfSvg,
      },
    ],
    specs: [
      { label: 'چرخ‌ها', value: '۴ عدد چرخ صنعتی چرخان با قفل توقف (نمونه)' },
      { label: 'کفه پایینی', value: 'صفحه چوب بلوط مقاوم برای قرارگیری کفش و سبد' },
      { label: 'قابلیت دمونتاژ', value: 'پیچ و مهره‌ای برای حمل و ارسال آسان' },
    ],
    faqs: [
      {
        question: 'آیا چرخ‌ها روی سرامیک صدا یا خط می‌اندازند؟',
        answer: 'در این طراحی چرخ‌های روکش‌دار نرم در نظر گرفته شده تا حرکتی روان روی کف فروشگاه داشته باشد.',
      },
    ],
  },
  {
    id: 'regal-mannequin-velvet',
    title: 'مانکن نیم‌تنه مخمل مشکی پایه استیل طلایی (نمونه)',
    englishModel: 'REGAL AMIRI Velvet Bust M2',
    brandName: 'رگال امیری',
    categoryId: 'mannequins',
    categoryLabel: 'مانکن نمایش لباس',
    image: mannequinTailorBlackSvg,
    gallery: [mannequinTailorBlackSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'مانکن مجلسی و ویترینی با روکش مخمل مشکی، کمربند تزئینی برنجی و پایه دیسکی استیل.',
    fullDescription:
      'روکش مخمل مشکی کنتراست چشمگیری با لباس‌های روشن، مجلسی و کت‌وشلوارهای اسپرت ایجاد می‌کند. پایه دیسکی سنگین استیل طلایی، پایداری مانکن را در فضای پرتردد فروشگاه تضمین می‌کند. داده‌ها نمونه هستند.',
    variants: [
      {
        id: 'velvet-black-std',
        label: 'مخمل مشکی · پایه استیل طلایی',
        colorName: 'مخمل مشکی و طلایی',
        colorHex: '#141416',
        optionGroupLabel: 'سایز نمونه',
        optionValue: 'سایز ۳۸-۴۰ · پایه دیسکی سنگین',
        price: 4450000,
        stock: 8,
        image: mannequinTailorBlackSvg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'مخمل متراکم ضدپررز (نمونه)' },
      { label: 'نوع پایه', value: 'کفی دیسکی استیل آبکاری طلایی با میله قابل تنظیم' },
      { label: 'جزئیات', value: 'سرشانه و درپوش گردن برنجی' },
    ],
    faqs: [
      {
        question: 'ارتفاع کل مانکن قابل تغییر است؟',
        answer: 'بله، پیچ تنظیم زیر تنه امکان تغییر ارتفاع بر اساس قد مانتو یا پیراهن را فراهم می‌کند.',
      },
    ],
  },
  {
    id: 'regal-mirror-led',
    title: 'آینه قدی مستطیلی با نور مخفی لمسی (نمونه)',
    englishModel: 'REGAL AMIRI Halo Mirror L2',
    brandName: 'رگال امیری',
    categoryId: 'mirrors',
    categoryLabel: 'آینه قدی و مزون',
    image: mirrorLedFrameSvg,
    gallery: [mirrorLedFrameSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'آینه تمام‌قد اتاق پرو با نور خطی آفتابی ملایم و کلید تاچ روی شیشه در فریم مشکی.',
    fullDescription:
      'نورپردازی غیرمستقیم و یکنواخت در آینه‌های مزون کمک می‌کند رنگ واقعی پارچه و دوخت لباس در اتاق پرو بهتر دیده شود. فریم باریک مشکی جلوه‌ای مدرن به فضا می‌بخشد. مشخصات و قیمت نمونه هستند.',
    variants: [
      {
        id: 'mirror-led-180',
        label: 'مشکی مات · نور آفتابی · ۱۸۰×۷۰',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'ابعاد و نور نمونه',
        optionValue: '۱۸۰ × ۷۰ سانتی‌متر · LED گرم',
        price: 7200000,
        originalPrice: 7900000,
        stock: 5,
        image: mirrorLedFrameSvg,
      },
    ],
    specs: [
      { label: 'نورپردازی', value: 'ریسه LED مخفی دور آینه با کلید لمسی (نمونه)' },
      { label: 'ابعاد کل', value: '۱۸۰ × ۷۰ سانتی‌متر' },
      { label: 'نوع فریم', value: 'فریم فلزی مشکی مات الکترواستاتیک' },
    ],
    faqs: [
      {
        question: 'منبع تغذیه نور آینه چگونه است؟',
        answer: 'در این طراحی نمونه آداپتور ۱۲ ولت کم‌مصرف پشت آینه تعبیه می‌شود و با دوشاخه استاندارد کار می‌کند.',
      },
    ],
  },
  {
    id: 'regal-display-console',
    title: 'میز و کنسول جزیره چیدمان بوتیک دوطبقه (نمونه)',
    englishModel: 'REGAL AMIRI Island Console C1',
    brandName: 'رگال امیری',
    categoryId: 'poufs',
    categoryLabel: 'پاف و چیدمان فروشگاهی',
    image: displayConsoleSvg,
    gallery: [displayConsoleSvg],
    hasVariants: true,
    shortDescription:
      'میز نمایش مرکزی فروشگاه با دو سطح چیدمان مناسب لباس‌های تاشده، کیف، کفش و اکسسوری.',
    fullDescription:
      'کنسول جزیره برای نقطه‌گذاری وسط سالن فروشگاه پوشاک و نظم‌دهی به کالاهای تاشده و اکسسوری طراحی شده است. ترکیب صفحه طرح سنگ روشن با فریم فلزی مشکی و طلایی به‌راحتی با رگال‌های امیری ست می‌شود. اطلاعات کالا نمونه است.',
    variants: [
      {
        id: 'console-140',
        label: 'صفحه طرح سنگ روشن · ۱۴۰ سانتی‌متر',
        colorName: 'سنگ کرم و مشکی',
        colorHex: '#e6dfd4',
        optionGroupLabel: 'ابعاد میز نمونه',
        optionValue: '۱۴۰ × ۶۰ × ارتفاع ۸۰ سانتی‌متر',
        price: 8900000,
        originalPrice: 9600000,
        stock: 4,
        image: displayConsoleSvg,
      },
      {
        id: 'console-180',
        label: 'صفحه طرح سنگ روشن · ۱۸۰ سانتی‌متر',
        colorName: 'سنگ کرم و طلایی',
        colorHex: '#c69e50',
        optionGroupLabel: 'ابعاد میز نمونه',
        optionValue: '۱۸۰ × ۷۰ × ارتفاع ۸۰ سانتی‌متر',
        price: 10400000,
        stock: 2,
        image: displayConsoleSvg,
      },
    ],
    specs: [
      { label: 'صفحات میز', value: 'روکش طرح سنگ تراورتن مات قابل شست‌وشو (نمونه)' },
      { label: 'اسکلت پایه', value: 'پروفیل فلزی مشکی با قیدهای طلایی' },
      { label: 'کاربرد', value: 'چیدمان وسط سالن بوتیک، نمایش کیف و لباس تاشده' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
