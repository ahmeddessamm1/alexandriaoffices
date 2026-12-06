import type { Lang } from '../site.config';

export const ui = {
  en: {
    siteName: 'Alexandria Offices',
    tagline: 'The guide to setting up an office in Alexandria, Egypt',
    nav: { home: 'Home', guides: 'Guides', districts: 'Districts', glossary: 'Glossary', contact: 'Contact', about: 'About' },
    switchLang: 'العربية',
    readGuide: 'Read guide',
    allGuides: 'All guides',
    updated: 'Last checked',
    minRead: 'min read',
    sources: 'Sources',
    sourcesNote: 'Facts on this page are checked against the sources below. Laws, fees and procedures change — confirm with the relevant authority or a licensed professional before acting. This guide is general information, not legal advice.',
    onThisPage: 'On this page',
    footerAbout: 'An independent, fact-checked guide to offices, serviced offices, virtual offices and setting up a business in Alexandria, Egypt.',
    editorial: 'How we check facts',
    rights: 'All rights reserved.',
    breadcrumbHome: 'Home',
    breadcrumbGuides: 'Guides',
    related: 'Related guides',
  },
  ar: {
    siteName: 'مكاتب إسكندرية',
    tagline: 'دليلك لتجهيز مكتب في إسكندرية',
    nav: { home: 'الرئيسية', guides: 'الأدلة', districts: 'المناطق', glossary: 'القاموس', contact: 'تواصل معانا', about: 'عن الموقع' },
    switchLang: 'English',
    readGuide: 'اقرا الدليل',
    allGuides: 'كل الأدلة',
    updated: 'آخر مراجعة',
    minRead: 'دقايق قراية',
    sources: 'المصادر',
    sourcesNote: 'المعلومات في الصفحة دي متراجعة على المصادر اللي تحت. القوانين والرسوم والإجراءات بتتغير — اتأكد من الجهة المختصة أو من محامي أو محاسب مرخّص قبل ما تتصرف. الدليل ده معلومات مش استشارة قانونية.',
    onThisPage: 'في الصفحة دي',
    footerAbout: 'دليل مستقل ومتراجع للمكاتب والمكاتب المجهزة والمكاتب الافتراضية وتأسيس الشركات في إسكندرية.',
    editorial: 'إزاي بنراجع المعلومات',
    rights: 'جميع الحقوق محفوظة.',
    breadcrumbHome: 'الرئيسية',
    breadcrumbGuides: 'الأدلة',
    related: 'أدلة ليها علاقة',
  },
} as const;

export const t = (lang: Lang) => ui[lang];
export const other = (lang: Lang): Lang => (lang === 'en' ? 'ar' : 'en');
