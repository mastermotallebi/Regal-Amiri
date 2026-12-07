import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'rack'
  | 'mannequin'
  | 'mirror'
  | 'pouf'
  | 'hanger'
  | 'wall'
  | 'rolling'
  | 'console';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-double-rack',
    title: 'رگال دوطبقه',
    icon: 'rack',
    badge: 'شاخص',
    slides: [
      {
        id: 'st-1-1',
        headline: 'رگال ایستاده دوطبقه با میله برنجی',
        caption: 'افزایش دو برابری ظرفیت آویز لباس در مزون و اتاق لباس با ترکیب مشکی مات و طلایی.',
        accentLabel: 'رگال لباس',
        targetProductId: 'regal-rack-double-gold',
        gradientClass: 'from-[#141416] via-[#261f12] to-[#141416]',
      },
      {
        id: 'st-1-2',
        headline: 'ابعاد و رنگ‌بندی متنوع (نمونه)',
        caption: 'انتخاب رنگ بدنه و عرض ۱۲۰ یا ۱۵۰ سانتی‌متر متناسب با متراژ فروشگاه یا منزل.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'regal-rack-double-gold',
        gradientClass: 'from-[#161514] via-[#2d2314] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-mannequin',
    title: 'مانکن کتان',
    icon: 'mannequin',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-2-1',
        headline: 'مانکن سوزن‌خور کتان با پایه گردو',
        caption: 'انتخابی ماندگار برای ویترین بوتیک، طراحی مولاژ و عکاسی پوشاک.',
        accentLabel: 'مانکن مزون',
        targetProductId: 'regal-mannequin-linen',
        gradientClass: 'from-[#1b1916] via-[#2c251a] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-mirror',
    title: 'آینه قدی',
    icon: 'mirror',
    slides: [
      {
        id: 'st-3-1',
        headline: 'آینه قدی قوسی قاب طلایی و مشکی',
        caption: 'آینه سوپرکلیر تمام‌قد با پایه تاشو جهت استقرار در اتاق پرو یا تکیه به دیوار.',
        accentLabel: 'آینه و پرو',
        targetProductId: 'regal-mirror-arched',
        gradientClass: 'from-[#141416] via-[#231d13] to-[#181715]',
      },
    ],
  },
  {
    id: 'story-pouf',
    title: 'پاف پرو',
    icon: 'pouf',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'پاف گرد بوکله و مخمل پایه طلایی',
        caption: 'تکمیل‌کننده دکوراسیون اتاق پرو مزون‌ها و فروشگاه‌های کیف و کفش.',
        accentLabel: 'دکوراسیون پرو',
        targetProductId: 'regal-pouf-boucle',
        gradientClass: 'from-[#181614] via-[#292217] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-hangers',
    title: 'چوب‌لباسی',
    icon: 'hanger',
    slides: [
      {
        id: 'st-5-1',
        headline: 'چوب‌لباسی چوب گردو با قلاب برنجی',
        caption: 'حفظ فرم سرشانه کت و مانتو همراه با جلوه منظم و یکدست روی رگال.',
        accentLabel: 'اکسسوری رگال',
        targetProductId: 'regal-hangers-walnut',
        gradientClass: 'from-[#1a1714] via-[#2c2216] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-wall-rack',
    title: 'رگال دیواری',
    icon: 'wall',
    slides: [
      {
        id: 'st-6-1',
        headline: 'رگال دیواری با طبقه چوبی',
        caption: 'بهره‌گیری بهینه از ارتفاع دیوار برای آویز لباس و چیدمان کیف و کفش در طبقه بالا.',
        accentLabel: 'چیدمان کم‌جا',
        targetProductId: 'regal-rack-wall-shelf',
        gradientClass: 'from-[#141416] via-[#241e16] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-rolling',
    title: 'رگال چرخ‌دار',
    icon: 'rolling',
    slides: [
      {
        id: 'st-7-1',
        headline: 'رگال متحرک چرخ‌دار با کفه بلوط',
        caption: 'جابه‌جایی آسان در سالن فروش یا کارگاه خیاطی همراه با چرخ‌های قفل‌دار.',
        accentLabel: 'تولیدی و مزون',
        targetProductId: 'regal-rack-rolling',
        gradientClass: 'from-[#151413] via-[#262015] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-console',
    title: 'میز جزیره',
    icon: 'console',
    slides: [
      {
        id: 'st-8-1',
        headline: 'میز و کنسول جزیره چیدمان بوتیک',
        caption: 'طراحی دوطبقه طرح سنگ و فلز برای نمایش لباس‌های تاشده و اکسسوری وسط سالن.',
        accentLabel: 'دکوراسیون مغازه',
        targetProductId: 'regal-display-console',
        gradientClass: 'from-[#141416] via-[#282115] to-[#141416]',
      },
    ],
  },
];
