// Business district hub pages. Written individually; time-sensitive facts live in sourced guides.

export interface DistrictText {
  name: string;
  summary: string; // <= 160 chars
  intro: string;
  profile: string;
  bestFor: string[];
  considerations: string[];
  officeTypes: string;
  access: string;
  tip: string;
}

export interface District {
  slug: string;
  order: number;
  en: DistrictText;
  ar: DistrictText;
}

export const DISTRICTS: District[] = [
  {
    slug: 'smouha',
    order: 1,
    en: {
      name: 'Smouha',
      summary: 'Smouha is Alexandria\'s leading district for modern offices, serviced offices and clinics — newer buildings, wider streets and easier parking.',
      intro: 'Smouha is a planned district a little inland from the Corniche and the first place most companies look when they want a modern office in Alexandria.',
      profile: 'Office towers, malls, medical buildings and residential compounds sit side by side. The district attracts corporate tenants, startups, serviced-office operators and clinics.',
      bestFor: ['Companies that receive clients and need a professional front', 'Serviced offices and coworking-based teams', 'Clinics and professional practices in purpose-built buildings'],
      considerations: ['Rents for modern buildings are typically higher than in older districts', 'Check that a unit is licensed for administrative or medical use before signing', 'Traffic builds at peak hours on main roads'],
      officeTypes: 'Serviced offices, coworking private rooms, administrative units in modern towers and medical units.',
      access: 'Close to Sidi Gaber railway station; reachable by car from all central districts. Parking is generally easier than on the seafront.',
      tip: 'If you are new to Alexandria, start in a serviced office here and decide on a long lease once you know where your clients and staff are.',
    },
    ar: {
      name: 'سموحة',
      summary: 'سموحة أهم منطقة في إسكندرية للمكاتب الحديثة والمكاتب المجهزة والعيادات — مباني أحدث، شوارع أوسع، وركن أسهل.',
      intro: 'سموحة منطقة مخططة جوّه الكورنيش شوية، وأول مكان أغلب الشركات بتدوّر فيه لما تحتاج مكتب حديث في إسكندرية.',
      profile: 'أبراج مكاتب ومولات ومباني طبية وكمبوندات سكنية جنب بعض. المنطقة بتجذب الشركات الكبيرة والستارت أب وشركات المكاتب المجهزة والعيادات.',
      bestFor: ['الشركات اللي بتستقبل عملاء ومحتاجة واجهة احترافية', 'المكاتب المجهزة والفرق اللي شغالة من كووركينج', 'العيادات والمكاتب المهنية في مباني معمولة لكده'],
      considerations: ['إيجار المباني الحديثة غالباً أعلى من المناطق القديمة', 'اتأكد إن الوحدة مرخصة إداري أو طبي قبل ما تمضي', 'الزحمة بتزيد وقت الذروة على الشوارع الرئيسية'],
      officeTypes: 'مكاتب مجهزة، أوض خاصة في كووركينج، وحدات إدارية في أبراج حديثة، ووحدات طبية.',
      access: 'قريبة من محطة سيدي جابر؛ وتوصلها بالعربية من كل مناطق النص. الركن غالباً أسهل من المناطق اللي على البحر.',
      tip: 'لو جديد في إسكندرية، ابدأ بمكتب مجهز هنا، وقرر الإيجار الطويل لما تعرف عملاءك وموظفينك فين.',
    },
  },
  {
    slug: 'sporting-ibrahimiya',
    order: 2,
    en: {
      name: 'Sporting & Ibrahimiya',
      summary: 'Sporting and Ibrahimiya: central, practical business areas along Port Said Street for SMEs, consultancies and professional offices.',
      intro: 'Sporting and Ibrahimiya run along Port Said Street between Downtown and Smouha — central, well connected and full of small and medium businesses.',
      profile: 'A dense mix of apartment buildings converted to offices, clinics, shops and a growing number of modern office units.',
      bestFor: ['SMEs and consultancies that need a central address', 'Professional offices (accountants, engineers, lawyers)', 'Teams whose staff come from across the city'],
      considerations: ['Building quality varies a lot — inspect wiring, lifts and generator coverage', 'Residential buildings may not permit commercial use; check the contract and permits', 'Limited parking on side streets'],
      officeTypes: 'Administrative units, converted apartments, some serviced offices and coworking.',
      access: 'Port Said Street connects it with Downtown and the east, and replacement buses for the Raml tram (closed for rebuilding since April 2026) run nearby; Smouha and Sidi Gaber are a short drive.',
      tip: 'Ask whether the unit is registered as administrative (إداري) — it affects licensing, company registration and utilities.',
    },
    ar: {
      name: 'سبورتنج والإبراهيمية',
      summary: 'سبورتنج والإبراهيمية: مناطق بيزنس في النص وعملية على شارع بورسعيد للشركات الصغيرة والمتوسطة والاستشارات والمكاتب المهنية.',
      intro: 'سبورتنج والإبراهيمية ماشيين على شارع بورسعيد بين وسط البلد وسموحة — في النص، موصّلين كويس، ومليانين شركات صغيرة ومتوسطة.',
      profile: 'خليط كثيف من شقق اتحولت لمكاتب، وعيادات، ومحلات، وعدد بيزيد من الوحدات الإدارية الحديثة.',
      bestFor: ['الشركات الصغيرة والمتوسطة والاستشارات اللي محتاجة عنوان في النص', 'المكاتب المهنية (محاسبين، مهندسين، محامين)', 'الفرق اللي موظفينها جايين من كل حتة في البلد'],
      considerations: ['جودة المباني بتفرق جداً — افحص الكهربا والأسانسير والمولد', 'المباني السكنية ممكن متسمحش بالاستخدام التجاري؛ راجع العقد والتصاريح', 'الركن قليل في الشوارع الجانبية'],
      officeTypes: 'وحدات إدارية، شقق متحولة، وبعض المكاتب المجهزة والكووركينج.',
      access: 'شارع بورسعيد بيوصلها بوسط البلد والشرق، والأتوبيسات البديلة لترام الرمل (واقف للتطوير من أبريل 2026) ماشية قريب منها؛ وسموحة وسيدي جابر مشوار قصير بالعربية.',
      tip: 'اسأل لو الوحدة متسجلة إداري — ده بيأثر على الترخيص وتسجيل الشركة والمرافق.',
    },
  },
  {
    slug: 'sidi-gaber',
    order: 3,
    en: {
      name: 'Sidi Gaber',
      summary: 'Sidi Gaber: an office base next to one of Alexandria\'s main railway stations — ideal for companies with frequent Cairo travel.',
      intro: 'Sidi Gaber grew around Sidi Gaber railway station, one of Alexandria\'s two main stations for trains to and from Cairo.',
      profile: 'Busy and commercial, with offices, shops and services clustered around the station and Abu Qir Street.',
      bestFor: ['Companies with staff or clients traveling from Cairo', 'Regional or branch offices of Cairo-based companies', 'Meeting rooms for visitors arriving by train'],
      considerations: ['Crowds and traffic around the station', 'Fewer premium office buildings than Smouha'],
      officeTypes: 'Administrative units, small offices and meeting-room rentals nearby.',
      access: 'Trains from Cairo; Abu Qir Street and Port Said Street link it to the rest of the city. The Abu Qir metro, starting at Misr Station, is due to enter service in 2027 and should speed up east–west travel.',
      tip: 'For a Cairo company opening in Alexandria, an office walking distance from the station saves hours every week.',
    },
    ar: {
      name: 'سيدي جابر',
      summary: 'سيدي جابر: قاعدة مكاتب جنب واحدة من أهم محطات القطر في إسكندرية — مثالية للشركات اللي بتسافر القاهرة كتير.',
      intro: 'سيدي جابر كبرت حوالين محطة سيدي جابر، واحدة من أهم محطتين في إسكندرية لقطارات القاهرة.',
      profile: 'زحمة وتجارية، فيها مكاتب ومحلات وخدمات متجمعة حوالين المحطة وشارع أبو قير.',
      bestFor: ['الشركات اللي موظفينها أو عملاءها جايين من القاهرة', 'فروع أو مكاتب إقليمية لشركات قاهرية', 'أوض اجتماعات للزوار الجايين بالقطر'],
      considerations: ['الزحمة حوالين المحطة', 'مباني مكاتب فاخرة أقل من سموحة'],
      officeTypes: 'وحدات إدارية، مكاتب صغيرة، وتأجير أوض اجتماعات قريب.',
      access: 'قطارات القاهرة؛ وشارع أبو قير وشارع بورسعيد بيوصلوها بباقي البلد. ومترو أبو قير، اللي بيبدأ من محطة مصر، متوقع يدخل الخدمة في 2027 وهيسرّع التنقل شرق–غرب.',
      tip: 'لشركة قاهرية بتفتح في إسكندرية، مكتب على مسافة مشي من المحطة بيوفّر ساعات كل أسبوع.',
    },
  },
  {
    slug: 'downtown-raml',
    order: 4,
    en: {
      name: 'Raml Station & Downtown',
      summary: 'Downtown Alexandria and Raml Station: historic offices, established law and accounting firms, banks — and old-rent units now changing hands.',
      intro: 'Alexandria\'s historic center around Raml Station and Saad Zaghloul Square has long been home to law firms, accountants, banks, shipping agents and trading companies.',
      profile: 'Grand older buildings with high ceilings and character, mixed with offices that have been in the same hands for decades.',
      bestFor: ['Law, accounting and professional firms that value a traditional address', 'Businesses dealing with banks and government offices downtown', 'Companies that want character and a central location'],
      considerations: ['Older buildings: check structure, wiring, lifts and power backup', 'Some units are under old-rent contracts being phased out under the 2025 reform — get legal advice', 'Parking and traffic are difficult'],
      officeTypes: 'Traditional office apartments, administrative units in older buildings, some refurbished offices.',
      access: 'The historic tram hub and the Corniche; well served by taxis, microbuses and the replacement buses for the closed Raml tram. Misr railway station, the western end of the Abu Qir metro due in 2027, is nearby.',
      tip: 'Read our lease guide before taking over a downtown unit with an old-rent history.',
    },
    ar: {
      name: 'محطة الرمل ووسط البلد',
      summary: 'وسط إسكندرية ومحطة الرمل: مكاتب تاريخية، مكاتب محاماة ومحاسبة عريقة، بنوك — ووحدات إيجار قديم بتتنقل دلوقتي.',
      intro: 'وسط إسكندرية التاريخي حوالين محطة الرمل وميدان سعد زغلول كان من زمان مقر مكاتب محاماة ومحاسبين وبنوك وتوكيلات ملاحية وشركات تجارة.',
      profile: 'مباني قديمة فخمة بأسقف عالية وطابع خاص، ومعاها مكاتب في نفس الإيد من عشرات السنين.',
      bestFor: ['مكاتب المحاماة والمحاسبة والمكاتب المهنية اللي بتقدّر العنوان التقليدي', 'الشركات اللي بتتعامل مع البنوك والمصالح الحكومية في وسط البلد', 'الشركات اللي عايزة طابع ومكان في النص'],
      considerations: ['مباني قديمة: افحص الإنشاءات والكهربا والأسانسير والكهربا الاحتياطي', 'بعض الوحدات على عقود إيجار قديم بتتلغي بتعديل ٢٠٢٥ — خد استشارة قانونية', 'الركن والزحمة صعبين'],
      officeTypes: 'شقق مكاتب تقليدية، وحدات إدارية في مباني قديمة، وبعض المكاتب المتجددة.',
      access: 'ملتقى خطوط الترام التاريخية والكورنيش؛ والتاكسي والميكروباص والأتوبيسات البديلة لترام الرمل الواقف موجودين. ومحطة مصر، أول محطة في مترو أبو قير المتوقع في 2027، قريبة.',
      tip: 'اقرا دليل الإيجار قبل ما تستلم وحدة في وسط البلد كان عليها إيجار قديم.',
    },
  },
  {
    slug: 'seafront-east',
    order: 5,
    en: {
      name: 'Roushdy, Stanley, Gleem & San Stefano',
      summary: 'The eastern seafront — Roushdy to San Stefano: residential areas with clinics, small offices, hotel meeting venues and sea views.',
      intro: 'The seafront belt from Roushdy through Stanley and Gleem to San Stefano is mainly residential, with clinics, small offices and some modern mixed-use developments.',
      profile: 'Upscale residential neighborhoods along the Corniche, with hotels and a large modern development at San Stefano.',
      bestFor: ['Clinics and professional practices serving local residents', 'Small boutique offices', 'Client meetings and events in hotel venues'],
      considerations: ['Residential buildings may restrict commercial use', 'Corniche traffic and limited parking', 'Fewer dedicated office buildings'],
      officeTypes: 'Small administrative or medical units, apartments with permitted office use, hotel meeting rooms.',
      access: 'The Corniche and Abu Qir Street; Smouha is a short drive inland.',
      tip: 'For a clinic or practice serving families in the east of the city, these neighborhoods put you close to your patients or clients.',
    },
    ar: {
      name: 'رشدي وستانلي وجليم وسان ستيفانو',
      summary: 'البحر الشرقي — من رشدي لسان ستيفانو: مناطق سكنية فيها عيادات ومكاتب صغيرة وقاعات اجتماعات فنادق وفيو بحر.',
      intro: 'الحزام اللي على البحر من رشدي لستانلي وجليم لحد سان ستيفانو سكني في الأساس، وفيه عيادات ومكاتب صغيرة وبعض المشاريع الحديثة متعددة الاستخدام.',
      profile: 'أحياء سكنية راقية على الكورنيش، فيها فنادق ومشروع حديث كبير في سان ستيفانو.',
      bestFor: ['العيادات والمكاتب المهنية اللي بتخدم سكان المنطقة', 'المكاتب الصغيرة المميزة', 'مقابلات العملاء والإيفنتات في قاعات الفنادق'],
      considerations: ['المباني السكنية ممكن تمنع الاستخدام التجاري', 'زحمة الكورنيش والركن قليل', 'مباني مكاتب مخصصة أقل'],
      officeTypes: 'وحدات إدارية أو طبية صغيرة، شقق مسموح فيها بالمكاتب، وقاعات اجتماعات في الفنادق.',
      access: 'الكورنيش وشارع أبو قير؛ وسموحة مشوار قصير جوّه.',
      tip: 'لعيادة أو مكتب بيخدم عائلات شرق البلد، المناطق دي بتقرّبك من مرضاك أو عملاءك.',
    },
  },
  {
    slug: 'amreya-free-zone',
    order: 6,
    en: {
      name: 'Amreya & the Alexandria Public Free Zone',
      summary: 'Amreya and the Alexandria Public Free Zone: Alexandria\'s main hub for export-oriented manufacturing, warehousing and logistics.',
      intro: 'West of the city center, Amreya is home to the Alexandria Public Free Zone, one of the public free zones overseen by GAFI, and to industrial and logistics activity serving the ports.',
      profile: 'Factories, warehouses and logistics companies, with offices usually attached to operations rather than standalone.',
      bestFor: ['Export-oriented manufacturing and trading', 'Warehousing and logistics linked to the ports', 'Companies that want free zone customs and tax treatment'],
      considerations: ['Free zone eligibility and rules are set by GAFI — check before planning', 'Distance from central Alexandria for staff and clients', 'Admin teams may prefer a city office plus a site office'],
      officeTypes: 'Site offices within industrial or free zone plots; administrative offices in the city for client-facing teams.',
      access: 'West of the city along the main roads toward the desert road and Borg El Arab; plan staff transport.',
      tip: 'Many companies split: operations in Amreya, a small client-facing office in Smouha or Sporting.',
    },
    ar: {
      name: 'العامرية والمنطقة الحرة العامة',
      summary: 'العامرية والمنطقة الحرة العامة بالإسكندرية: المركز الرئيسي للتصنيع للتصدير والمخازن واللوجيستيات في إسكندرية.',
      intro: 'غرب وسط المدينة، العامرية فيها المنطقة الحرة العامة بالإسكندرية، واحدة من المناطق الحرة العامة اللي تحت إشراف هيئة الاستثمار، وفيها نشاط صناعي ولوجيستي بيخدم الموانئ.',
      profile: 'مصانع ومخازن وشركات لوجيستيات، والمكاتب غالباً جزء من التشغيل مش مستقلة.',
      bestFor: ['التصنيع والتجارة الموجهة للتصدير', 'المخازن واللوجيستيات المرتبطة بالموانئ', 'الشركات اللي عايزة معاملة جمركية وضريبية للمنطقة الحرة'],
      considerations: ['شروط وقواعد المنطقة الحرة بتحددها هيئة الاستثمار — اتأكد قبل ما تخطط', 'بعيدة عن نص إسكندرية للموظفين والعملاء', 'الفرق الإدارية ممكن تفضّل مكتب في المدينة ومكتب في الموقع'],
      officeTypes: 'مكاتب موقع جوّه الأراضي الصناعية أو المنطقة الحرة؛ ومكاتب إدارية في المدينة للفرق اللي بتتعامل مع العملاء.',
      access: 'غرب المدينة على الطرق الرئيسية ناحية الطريق الصحراوي وبرج العرب؛ خطط لمواصلات الموظفين.',
      tip: 'شركات كتير بتقسم: التشغيل في العامرية، ومكتب صغير للعملاء في سموحة أو سبورتنج.',
    },
  },
  {
    slug: 'new-borg-el-arab',
    order: 7,
    en: {
      name: 'New Borg El Arab',
      summary: 'New Borg El Arab: an industrial new city south-west of Alexandria near Borg El Arab Airport, with a planned new public free zone.',
      intro: 'New Borg El Arab is a new city south-west of Alexandria with a large industrial area and Borg El Arab Airport nearby.',
      profile: 'Industrial plots and factories across sectors such as food, textiles and plastics, plus residential areas for workers and their families.',
      bestFor: ['Manufacturing and large facilities that need land', 'Companies that benefit from proximity to the airport', 'Businesses evaluating the planned new public free zone'],
      considerations: ['Distance from central Alexandria', 'Check the current status of the planned free zone with GAFI before relying on it', 'Staff transport and housing need planning'],
      officeTypes: 'Factory and site offices; industrial units with attached administration.',
      access: 'South-west of Alexandria via the main desert roads; close to Borg El Arab Airport.',
      tip: 'Visit at shift-change time to understand traffic and staff transport before committing.',
    },
    ar: {
      name: 'برج العرب الجديدة',
      summary: 'برج العرب الجديدة: مدينة صناعية جديدة جنوب غرب إسكندرية جنب مطار برج العرب، وفيها منطقة حرة عامة جديدة مخططة.',
      intro: 'برج العرب الجديدة مدينة جديدة جنوب غرب إسكندرية فيها منطقة صناعية كبيرة ومطار برج العرب قريب منها.',
      profile: 'أراضي صناعية ومصانع في قطاعات زي الأغذية والنسيج والبلاستيك، ومعاها مناطق سكنية للعمال وعائلاتهم.',
      bestFor: ['التصنيع والمنشآت الكبيرة اللي محتاجة أرض', 'الشركات اللي بتستفيد من القرب من المطار', 'الشركات اللي بتدرس المنطقة الحرة العامة الجديدة المخططة'],
      considerations: ['بعيدة عن نص إسكندرية', 'اتأكد من الوضع الحالي للمنطقة الحرة المخططة من الهيئة قبل ما تعتمد عليها', 'مواصلات وسكن الموظفين محتاجين تخطيط'],
      officeTypes: 'مكاتب مصانع ومواقع؛ ووحدات صناعية بإدارة ملحقة.',
      access: 'جنوب غرب إسكندرية من الطرق الصحراوية الرئيسية؛ قريبة من مطار برج العرب.',
      tip: 'زور المكان وقت تغيير الوردية عشان تفهم الزحمة ومواصلات الموظفين قبل ما تلتزم.',
    },
  },
];
