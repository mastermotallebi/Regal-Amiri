export type CategoryId =
  | 'all'
  | 'racks'
  | 'mannequins'
  | 'mirrors'
  | 'hangers'
  | 'poufs';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه تجهیزات',
    shortTitle: 'همه',
    description: 'نمایش تمام رگال‌ها، مانکن‌ها، آینه‌ها و تجهیزات دکوراسیون رگال امیری',
  },
  {
    id: 'racks',
    title: 'رگال لباس',
    shortTitle: 'رگال',
    description: 'رگال‌های ایستاده، دوطبقه، دیواری و چرخ‌دار برای بوتیک، مزون و منزل',
  },
  {
    id: 'mannequins',
    title: 'مانکن نمایش لباس',
    shortTitle: 'مانکن',
    description: 'مانکن‌های کتان و مخمل سوزن‌خور با پایه چوبی و استیل',
  },
  {
    id: 'mirrors',
    title: 'آینه قدی و مزون',
    shortTitle: 'آینه',
    description: 'آینه‌های قدی قوسی، قاب فلزی و آینه‌های نورمخفی‌دار اتاق پرو',
  },
  {
    id: 'hangers',
    title: 'چوب‌لباسی',
    shortTitle: 'چوب‌لباسی',
    description: 'چوب‌لباسی‌های چوب گردو و راش با قلاب برنجی چرخان',
  },
  {
    id: 'poufs',
    title: 'پاف و چیدمان فروشگاهی',
    shortTitle: 'پاف و استند',
    description: 'پاف‌های اتاق پرو و کنسول‌های جزیره نمایش پوشاک و اکسسوری',
  },
];
