import type { CategoryId } from './categories';

import heroBoutiqueImg from '../assets/images/hero_boutique_showroom_1796632401462.jpg';
import rackDoubleGoldImg from '../assets/images/product_rack_double_gold_1796632402026.jpg';
import mannequinLinenImg from '../assets/images/product_mannequin_linen_1796632402915.jpg';
import mirrorArchedImg from '../assets/images/product_mirror_arched_1796632401746.jpg';
import poufVelvetImg from '../assets/images/product_pouf_velvet_1796632403299.jpg';
import hangersWoodBrassImg from '../assets/images/product_hangers_wood_brass_1796632403326.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-showroom',
    eyebrow: 'تولید و عرضه تجهیزات چیدمان فروشگاهی',
    title: 'رگال امیری؛ نظم و شکوه فضای بوتیک و مزون',
    subtitle:
      'انواع رگال لباس، مانکن کتان، آینه قدی و پاف اتاق پرو با طراحی مدرن و متریال ماندگار — اصفهان',
    ctaLabel: 'مشاهده رگال شاخص',
    targetProductId: 'regal-rack-double-gold',
    image: heroBoutiqueImg,
    gradientBg: 'from-[#141416] via-[#1c1a17] to-[#2b2317]',
  },
  {
    id: 'slide-mannequin-mirror',
    eyebrow: 'تجهیزات نمایش و اتاق پرو',
    title: 'مانکن‌های کتان و آینه‌های قدی قوسی',
    subtitle:
      'ترکیب گرم چوب گردو، کتان طبیعی و فریم برنجی برای نمایش حرفه‌ای پوشاک در مزون‌ها و ویترین‌ها',
    ctaLabel: 'بررسی مانکن‌ها',
    targetCategory: 'mannequins',
    image: mannequinLinenImg,
    gradientBg: 'from-[#161514] via-[#241f18] to-[#141416]',
  },
  {
    id: 'slide-racks-home',
    eyebrow: 'کاربردی برای فروشگاه و منزل',
    title: 'رگال‌های دوطبقه، دیواری و چرخ‌دار',
    subtitle:
      'پوشش رنگ الکترواستاتیک مقاوم و ابعاد متنوع متناسب با متراژ اتاق لباس یا سالن فروش',
    ctaLabel: 'همه رگال‌های لباس',
    targetCategory: 'racks',
    image: rackDoubleGoldImg,
    gradientBg: 'from-[#141416] via-[#261f12] to-[#141416]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-racks',
    tag: 'تولید تخصصی',
    title: 'رگال لباس مدرن',
    subtitle: 'ایستاده، دوطبقه و دیواری',
    categoryId: 'racks',
    image: rackDoubleGoldImg,
    surfaceGradient: 'from-[#181716] via-[#272219] to-[#3a2d17]',
  },
  {
    id: 'quad-mannequins',
    tag: 'ویترین و مولاژ',
    title: 'مانکن کتان و مخمل',
    subtitle: 'سوزن‌خور با پایه چوبی و استیل',
    categoryId: 'mannequins',
    image: mannequinLinenImg,
    surfaceGradient: 'from-[#1c1b19] via-[#2b251c] to-[#1a1815]',
  },
  {
    id: 'quad-mirrors',
    tag: 'اتاق پرو و منزل',
    title: 'آینه قدی قوسی و نوردار',
    subtitle: 'شیشه سوپرکلیر قاب فلزی',
    categoryId: 'mirrors',
    image: mirrorArchedImg,
    surfaceGradient: 'from-[#141416] via-[#252119] to-[#362b16]',
  },
  {
    id: 'quad-poufs',
    tag: 'تکمیل چیدمان',
    title: 'پاف پرو و چوب‌لباسی',
    subtitle: 'بوکله، مخمل و چوب گردو',
    categoryId: 'poufs',
    image: poufVelvetImg,
    surfaceGradient: 'from-[#1a1917] via-[#2d251a] to-[#171614]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'sp-boutique', name: 'بوتیک پوشاک', subtitle: 'چیدمان رگال و کنسول فروشگاهی' },
  { id: 'sp-maison', name: 'مزون تخصصی', subtitle: 'مانکن مولاژ، آینه قدی و پاف' },
  { id: 'sp-home', name: 'اتاق لباس منزل', subtitle: 'رگال‌های کم‌جا و چوب‌لباسی یکدست' },
  { id: 'sp-atelier', name: 'تولیدی و کارگاه', subtitle: 'رگال‌های چرخ‌دار و مقاوم' },
  { id: 'sp-interior', name: 'دکوراسیون داخلی', subtitle: 'طراحی هماهنگ برنجی و مشکی مات' },
  { id: 'sp-showroom', name: 'شوروم طراحی لباس', subtitle: 'نمایش کالکشن فصلی با نظم بصری' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'mt-steel', name: 'پروفیل صنعتی', subtitle: 'رنگ کوره‌ای الکترواستاتیک' },
  { id: 'mt-brass', name: 'آبکاری برنجی', subtitle: 'میله آویز و یراق‌آلات طلایی' },
  { id: 'mt-linen', name: 'کتان و مخمل', subtitle: 'روکش مانکن‌های سوزن‌خور' },
  { id: 'mt-walnut', name: 'چوب گردو و راش', subtitle: 'چوب‌لباسی و پایه سه‌شاخه' },
  { id: 'mt-mirror', name: 'آینه سوپرکلیر', subtitle: 'شفافیت بالا و فریم ظریف' },
  { id: 'mt-boucle', name: 'پارچه بوکله', subtitle: 'پاف‌های مدرن اتاق پرو' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-racks',
    title: 'رگال‌های ایستاده و دیواری',
    subtitle: 'طراحی‌های مدرن برای چیدمان حرفه‌ای فروشگاه و منزل',
    categoryId: 'racks',
    image: rackDoubleGoldImg,
  },
  {
    id: 'spot-hangers',
    title: 'چوب‌لباسی چوبی و پاف اتاق پرو',
    subtitle: 'هماهنگی جزئیات برای زیبایی ویترین و اتاق پرو',
    categoryId: 'hangers',
    image: hangersWoodBrassImg,
  },
];
