// "Alexandria in numbers" for businesses: one citable figure per entry, with its date and source.
// Only add figures from a named source; put caveats in `note`. `asOf` is the date the figure refers to.
export interface Stat {
  id: string;
  group: 'companies' | 'people' | 'tax' | 'property';
  value: string;
  asOf: string;
  en: { label: string; note?: string };
  ar: { label: string; note?: string; value?: string };
  source: { title: string; publisher: string; url: string };
}

export const STAT_GROUPS = {
  companies: { en: 'Companies and investment', ar: 'الشركات والاستثمار' },
  people: { en: 'Employing people', ar: 'التوظيف' },
  tax: { en: 'Tax', ar: 'الضرايب' },
  property: { en: 'Offices, energy and transport', ar: 'المكاتب والطاقة والمواصلات' },
} as const;

export const STATS: Stat[] = [
  { id: 'alexandria-free-zone', group: 'companies', value: '416', asOf: 'June 2026',
    en: { label: 'Projects in the Alexandria Public Free Zone, with about $14.7 billion invested and about 55,000 direct jobs' },
    ar: { label: 'عدد المشروعات في المنطقة الحرة العامة بالإسكندرية، باستثمارات حوالي 14.7 مليار دولار وحوالي 55,000 فرصة عمل مباشرة' },
    source: { title: 'GAFI CEO visits Alexandria ISC and Public Free Zone', publisher: 'General Authority for Investment and Free Zones (GAFI)', url: 'https://www.gafi.gov.eg/English/MediaCenter/News/Pages/GAFI-CEO-Visits-Alexandria-ISC-and-Public-Free-Zone.aspx' } },
  { id: 'alexandria-isc-services', group: 'companies', value: '32,000', asOf: 'June 2026',
    en: { label: 'Companies that have received post-establishment services from the Alexandria Investors Services Centre' },
    ar: { label: 'عدد الشركات اللي اتقدملها خدمات ما بعد التأسيس في مركز خدمات المستثمرين بالإسكندرية' },
    source: { title: 'Alexandria Investors Services Centre delivers post-establishment services to 32,000 companies: GAFI', publisher: 'Daily News Egypt', url: 'https://www.dailynewsegypt.com/2026/06/08/alexandria-investors-services-centre-delivers-post-establishment-services-to-32000-companies-gafi/' } },
  { id: 'new-companies-h1-2026', group: 'companies', value: '26,000', asOf: 'January–June 2026',
    en: { label: 'New companies established in Egypt in the first half of 2026, according to the investment minister' },
    ar: { label: 'عدد الشركات الجديدة اللي اتأسست في مصر في النص الأول من 2026، حسب وزير الاستثمار' },
    source: { title: '26,000 new companies established in H1 2026: investment minister', publisher: 'Daily News Egypt', url: 'https://www.dailynewsegypt.com/2026/08/16/26000-new-companies-established-in-h1-2026-investment-minister/' } },
  { id: 'free-zone-projects-2025', group: 'companies', value: '152', asOf: '2025',
    en: { label: 'New free-zone projects approved in Egypt in 2025, bringing the total to 1,243' },
    ar: { label: 'عدد مشروعات المناطق الحرة الجديدة في مصر في 2025، والإجمالي بقى 1,243' },
    source: { title: 'Egypt’s free zones expand with 152 new projects in 2025, total reaches 1,243', publisher: 'Daily News Egypt', url: 'https://www.dailynewsegypt.com/?p=846533' } },
  { id: 'startup-funding-h1-2026', group: 'companies', value: '$327 million', asOf: 'January–June 2026',
    en: { label: 'Startup funding raised in Egypt in the first half of 2026, the most of any African country', note: 'Trackers count deals differently; other counts are lower.' },
    ar: { label: 'تمويل الشركات الناشئة في مصر في النص الأول من 2026، الأعلى في أفريقيا', note: 'المتابعين بيحسبوا الصفقات بطرق مختلفة؛ فيه أرقام تانية أقل.', value: '327 مليون دولار' },
    source: { title: 'Egypt leads Africa’s start-up funding revival as Nigeria regains momentum', publisher: 'African Business', url: 'https://african.business/2026/07/innov-africa-deals/egypt-leads-africas-start-up-funding-revival-as-nigeria-regains-momentum' } },
  { id: 'min-wage-2027', group: 'people', value: 'EGP 8,500', asOf: '1 January 2027',
    en: { label: 'Private-sector minimum wage per month, up from EGP 7,000; EGP 34 net per hour for part-time work' },
    ar: { label: 'الحد الأدنى لأجور القطاع الخاص في الشهر بدل 7,000 جنيه، و34 جنيه صافي في الساعة للشغل الجزئي', value: '8,500 جنيه' },
    source: { title: 'Egypt sets private-sector minimum wage at EGP 8,500 starting 2027', publisher: 'Egyptian Streets', url: 'https://egyptianstreets.com/2026/11/16/egypt-sets-private-sector-minimum-wage-at-egp-8500-starting-2027/' } },
  { id: 'employer-social-insurance', group: 'people', value: '18.75%', asOf: '2026',
    en: { label: 'Employer social insurance contribution on the insurable wage (employee share 11%)' },
    ar: { label: 'حصة صاحب العمل في التأمينات الاجتماعية من أجر الاشتراك (وحصة الموظف 11%)' },
    source: { title: 'Egypt: other taxes', publisher: 'PwC Worldwide Tax Summaries', url: 'https://taxsummaries.pwc.com/egypt/individual/other-taxes' } },
  { id: 'insurable-wage-2027', group: 'people', value: 'EGP 3,200–19,300', asOf: 'From January 2027',
    en: { label: 'Minimum and maximum monthly insurable wage, up from EGP 2,700–16,700 in 2026', note: 'Reported in November 2026; confirm with the National Organization for Social Insurance.' },
    ar: { label: 'الحد الأدنى والأقصى لأجر الاشتراك الشهري، بدل 2,700–16,700 جنيه في 2026', note: 'اتنشر في نوفمبر 2026؛ اتأكد من الهيئة القومية للتأمين الاجتماعي.', value: '3,200–19,300 جنيه' },
    source: { title: 'رفع الحد الأدنى والأقصى لأجر الاشتراك التأميني من يناير 2027', publisher: 'Banker', url: 'https://www.banker.news/161536' } },
  { id: 'corporate-tax', group: 'tax', value: '22.5%', asOf: '2026',
    en: { label: 'Standard corporate income tax rate on profits, with different rates for some sectors' },
    ar: { label: 'نسبة ضريبة الشركات الأساسية على الأرباح، ونسب مختلفة لبعض القطاعات' },
    source: { title: 'Egypt: corporate taxes on income', publisher: 'PwC Worldwide Tax Summaries', url: 'https://taxsummaries.pwc.com/egypt/corporate/taxes-on-corporate-income' } },
  { id: 'simplified-tax', group: 'tax', value: '0.4%–1.5%', asOf: 'Since 1 March 2025',
    en: { label: 'Tax on turnover under the simplified regime for enterprises with turnover up to EGP 20 million (Law 6/2025)' },
    ar: { label: 'الضريبة على رقم الأعمال في النظام المبسط للمشروعات اللي رقم أعمالها لحد 20 مليون جنيه (قانون 6 لسنة 2025)' },
    source: { title: 'Egypt introduces tax incentives and benefits for small enterprises', publisher: 'EY', url: 'https://www.ey.com/en_gl/technical/tax-alerts/egypt-introduces-tax-incentives-and-benefits-for-small-enterprises' } },
  { id: 'old-rent-commercial', group: 'property', value: '5 years', asOf: 'Law passed 2025',
    en: { label: 'Transition period for old-rent non-residential leases, with rent raised to five times its level and then by 15% a year' },
    ar: { label: 'الفترة الانتقالية لعقود الإيجار القديم لغير السكني، والإيجار بيبقى خمس أضعاف وبعدين بيزيد 15% كل سنة', value: '5 سنين' },
    source: { title: 'Egypt mandates 15% increase to deregulate old rent leases', publisher: 'Egypt Independent', url: 'https://www.egyptindependent.com/egypt-mandates-15-increase-to-deregulate-old-rent-leases/' } },
  { id: 'commercial-electricity-2026', group: 'property', value: '≈20%', asOf: 'April 2026',
    en: { label: 'Increase in commercial electricity tariffs' },
    ar: { label: 'زيادة أسعار الكهربا التجاري', value: 'حوالي 20%' },
    source: { title: 'Egypt raises commercial, higher-use household electricity tariffs from April', publisher: 'Zawya', url: 'https://www.zawya.com/en/economy/north-africa/egypt-raises-commercial-higher-use-household-electricity-tariffs-from-april-md09cpsd' } },
  { id: 'abu-qir-metro', group: 'property', value: 'April 2027', asOf: 'Announced October 2026',
    en: { label: 'Expected start of service on the Abu Qir metro, 21.7 km from Misr Station to Abu Qir with 20 stations', note: 'Earlier targets slipped.' },
    ar: { label: 'الميعاد المتوقع لتشغيل مترو أبو قير، 21.7 كيلو من محطة مصر لأبو قير بـ20 محطة', note: 'المواعيد اللي قبل كده اتأجلت.', value: 'أبريل 2027' },
    source: { title: 'Alexandria Metro to enter service in April 2027: Transport minister', publisher: 'Ahram Online', url: 'https://english.ahram.org.eg/News/580570.aspx' } },
  { id: 'urban-inflation', group: 'property', value: '12.7%', asOf: 'October 2026',
    en: { label: 'Annual urban consumer price inflation (core inflation 13.1%)' },
    ar: { label: 'التضخم السنوي في المدن (والتضخم الأساسي 13.1%)' },
    source: { title: 'Egypt inflation rate (CAPMAS data)', publisher: 'Trading Economics', url: 'https://tradingeconomics.com/egypt/inflation-cpi/news/598833' } },
];
