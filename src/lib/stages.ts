// The setup path: guides grouped into the three stages most businesses go through (home page and guides index).
// Each stage matches a tier of the Pharos drawing: square base, octagonal middle, round top.
import type { Guide } from './guides';
import type { Lang } from '../site.config';

export const STAGES = [
  { id: 'stage-register', shape: 'square', keys: ['register', 'foreign', 'golden-license', 'bank-account', 'cr-renewal', 'trademark', 'branch', 'shop-licence', 'importers', 'exporters', 'customs'],
    en: { no: 'Stage 1', short: 'Register', title: 'Register the company', desc: 'Legal form, commercial register, tax card, bank account and the registrations that follow.' },
    ar: { no: 'المرحلة 1', short: 'التأسيس', title: 'سجّل الشركة', desc: 'الشكل القانوني والسجل التجاري والبطاقة الضريبية وحساب البنك والتسجيلات اللي بعدها.' } },
  { id: 'stage-space', shape: 'octagon', keys: ['compare', 'virtual', 'districts', 'lease', 'lease-vat', 'old-rent', 'unit-types', 'residential-to-office', 'fitout', 'office-utilities', 'electricity-tariff', 'solar', 'moving', 'free-zone', 'sczone-vs-free-zone', 'industrial-land', 'venues'],
    en: { no: 'Stage 2', short: 'Space', title: 'Find and fit out the space', desc: 'Choose the office type and district, sign a safe lease, fit it out and connect the utilities.' },
    ar: { no: 'المرحلة 2', short: 'المكان', title: 'لاقي المكان وجهّزه', desc: 'اختار نوع المكتب والمنطقة، امضي عقد آمن، جهّز المكان ووصّل المرافق.' } },
  { id: 'stage-run', shape: 'circle', keys: ['company-tax', 'tax-package-2026', 'einvoice', 'withholding', 'online-store', 'data-protection', 'calendar-2027', 'hiring', 'payroll-tax', 'labour-law', 'min-wage', 'work-permits', 'sme-finance'],
    en: { no: 'Stage 3', short: 'Run', title: 'Run the business', desc: 'Taxes, e-invoicing, hiring staff and permits for foreign employees.' },
    ar: { no: 'المرحلة 3', short: 'التشغيل', title: 'شغّل الشركة', desc: 'الضرايب والفاتورة الإلكترونية والتعيين وتصاريح العمل للأجانب.' } },
] as const;

export function byStage(guides: Guide[], lang: Lang) {
  const used = new Set<string>();
  const groups = STAGES.map((st) => {
    const items = guides.filter((g) => (st.keys as readonly string[]).includes(g.data.key));
    items.forEach((g) => used.add(g.data.key));
    return { id: st.id, shape: st.shape, ...st[lang], items };
  });
  const rest = guides.filter((g) => !used.has(g.data.key));
  if (rest.length) groups.push({ id: 'stage-more', shape: 'circle', no: '', short: '', title: lang === 'ar' ? 'أدلة تانية' : 'More guides', desc: '', items: rest });
  return groups.filter((g) => g.items.length > 0);
}

/** Small outline of each tier's plan: square, octagon, circle. */
export const SHAPES: Record<string, string> = {
  square: '<rect x="5" y="5" width="22" height="22" />',
  octagon: '<path d="M11.4 4h9.2L28 11.4v9.2L20.6 28h-9.2L4 20.6v-9.2Z" />',
  circle: '<circle cx="16" cy="16" r="11.5" />',
};
