export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  goldAccent: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  locationLabel: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'regal-amiri',
  persianName: 'رگال امیری',
  latinName: 'REGAL AMIRI',
  domainTitle: 'تولید و عرضه انواع رگال لباس، مانکن و تجهیزات دکوراسیون فروشگاهی',
  slogan: 'طراحی مدرن، چیدمان ماندگار برای فروشگاه و منزل',
  description:
    'رگال امیری تولیدکننده و عرضه‌کننده انواع رگال لباس، مانکن، آینه قدی، چوب‌لباسی، پاف و تجهیزات دکوراسیون فروشگاهی با تمرکز بر طراحی‌های مدرن، زیبا و کاربردی برای بوتیک‌ها، مزون‌ها و منازل.',
  previewNotice:
    'پیش‌نمایش طراحی فروشگاه؛ کالاها، قیمت‌ها، موجودی و مشخصات درج‌شده به‌صورت نمونه ارائه شده‌اند.',
  locationLabel: 'اصفهان',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/885832345_18001468410030901_1519104868064217910_n__1__b0f1522e.jpg`,
  palette: {
    primary: '#9c6c19',
    primaryHover: '#7f5612',
    primarySoft: 'rgba(156, 108, 25, 0.1)',
    goldAccent: '#d4a84f',
    secondary: '#1f5f4f',
    background: '#faf8f5',
    surface: '#ffffff',
    surfaceAlt: '#f3efe8',
    text: '#161514',
    muted: '#666057',
    border: '#e6dfd3',
    dark: '#141416',
    darkElevated: '#1e1d20',
  },
  searchKeywords: [
    'رگال دوطبقه',
    'مانکن کتان',
    'آینه قدی قوسی',
    'پاف اتاق پرو',
    'چوب‌لباسی چوبی',
    'رگال دیواری',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-gold-accent', palette.goldAccent);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
