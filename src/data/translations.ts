import { IMAGES, type UseCaseId } from './company';

export type Language = 'ar' | 'en';

export interface TranslatedGalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  subtitle: string;
}

export interface SiteContent {
  metaTitle: string;
  companyName: string;
  productName: string;
  tagline: string;
  heritageClaim: string;
  naturalClaim: string;
  location: string;
  storageNote: string;
  nav: {
    home: string;
    product: string;
    gallery: string;
    products: string;
    quality: string;
    contact: string;
    orderNow: string;
    openMenu: string;
    closeMenu: string;
    mainNavLabel: string;
    mobileNavLabel: string;
    switchLabel: string;
    switchAriaLabel: string;
    recipes: string;
    faq: string;
    calves: string;
  };
  hero: {
    headline: string;
    descriptionPrefix: string;
    descriptionSuffix: string;
    ctaPrimary: string;
    ctaSecondary: string;
    imageAlt: string;
  };
  keySpecs: { value: string; label: string; detail: string }[];
  productSection: {
    kicker: string;
    heading: string;
    description: string;
    zoomLabel: (caption: string) => string;
    closeLightbox: string;
    gallery: TranslatedGalleryItem[];
    cardTitle: string;
    cardSubtitle: string;
    tabsAriaLabel: string;
    tabs: {
      specs: string;
      ingredients: string;
      storage: string;
    };
    specRows: { label: string; value: string }[];
    ingredients: { index: string; title: string; description: string }[];
    storagePoints: { number: string; title: string; description: string }[];
  };
  qualitySection: {
    kicker: string;
    heading: string;
    pillars: { number: string; title: string; body: string }[];
    useCasesLabel: string;
    useCasesAriaLabel: string;
    useCases: {
      id: UseCaseId;
      label: string;
      heading: string;
      summary: string;
      points: string[];
    }[];
    inquireCta: string;
  };
  contactSection: {
    kicker: string;
    heading: string;
    description: string;
    addressLabel: string;
    primaryPhoneLabel: string;
    secondaryPhoneLabel: string;
    emailLabel: string;
    copy: string;
    copied: string;
    copyWhatsappAria: string;
    copyPhoneAria: string;
    copyEmailAria: string;
    formTitle: string;
    formSubtitlePrefix: string;
    formSubtitleSuffix: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    businessLabel: string;
    businessTypes: string[];
    cityLabel: string;
    cityPlaceholder: string;
    quantityLabel: string;
    quantityPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    errorName: string;
    errorPhone: string;
    submitButton: string;
    emailAlternative: string;
    successTitle: string;
    successDescription: string;
    sendWhatsappNow: string;
    editOrder: string;
    whatsappGreeting: (data: {
      name: string;
      phone: string;
      businessType: string;
      city: string;
      quantity: string;
      notes: string;
    }) => string;
  };
  footer: {
    rights: (year: number) => string;
  };
  trustBar: {
    items: { title: string; detail: string }[];
  };
  floatingWhatsapp: {
    label: string;
    message: string;
  };
  themeToggle: {
    toDark: string;
    toLight: string;
  };
  wholesaleForm: {
    kicker: string;
    heading: string;
    description: string;
    nameLabel: string;
    namePlaceholder: string;
    cityLabel: string;
    cityPlaceholder: string;
    productLabel: string;
    quantityLabel: string;
    quantityPlaceholder: string;
    submitButton: string;
    errorName: string;
    message: (data: {
      name: string;
      city: string;
      product: string;
      quantity: string;
    }) => string;
  };
  orderWizard: {
    kicker: string;
    heading: string;
    description: string;
    productLabel: string;
    quantityLabel: string;
    orderTypeLabel: string;
    orderTypes: string[];
    deliveryLabel: string;
    deliveryOptions: string[];
    cityLabel: string;
    cities: string[];
    otherCity: string;
    cityPlaceholder: string;
    nameLabel: string;
    namePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    summaryTitle: string;
    submitButton: string;
    directWhatsapp: string;
    errorName: string;
    errorCity: string;
    kgUnit: string;
    messageTitle: string;
    messageClosing: string;
  };
  whereToFind: {
    kicker: string;
    heading: string;
    description: string;
    emptyNote: string;
    cta: string;
  };
  recipesSection: {
    kicker: string;
    heading: string;
    description: string;
    items: {
      title: string;
      intro: string;
      steps: string[];
      tip: string;
    }[];
  };
  faqSection: {
    kicker: string;
    heading: string;
    items: { question: string; answer: string }[];
  };
  calvesSection: {
    kicker: string;
    heading: string;
    description: string;
    badge: string;
    features: { title: string; detail: string }[];
    note: string;
    cta: string;
    whatsappMessage: string;
    offers: { id: string; title: string; detail: string; points: string[]; cta: string; image: string; imageAlt: string }[];
    stepsTitle: string;
    purchaseSteps: { title: string; detail: string }[];
    farm: {
      kicker: string;
      heading: string;
      description: string;
      steps: { title: string; detail: string }[];
      calvesLink: string;
      orderLink: string;
      mapLink: string;
    };
  };
  earthZoom: {
    startJourney: string;
    skipIntro: string;
    replayIntro: string;
    earthTitle: string;
    zoomMessage: string;
    factoryBadge: string;
  };
  gallerySection: {
    kicker: string;
    heading: string;
    description: string;
    categories: { id: string; label: string }[];
    items: {
      id: string;
      category: 'factory' | 'farm' | 'products';
      src: string;
      alt: string;
      caption: string;
      subtitle: string;
    }[];
  };
  productsSection: {
    kicker: string;
    heading: string;
    description: string;
    addToCart: string;
    viewCart: string;
    cartTitle: string;
    emptyCart: string;
    total: string;
    checkoutWhatsapp: string;
    closeCart: string;
    orderWhatsapp: string;
    priceNote: string;
    items: {
      id: string;
      name: string;
      unit: string;
      description: string;
      image: string;
      badge?: string;
      weight?: string;
    }[];
  };
  estimatorSection: {
    kicker: string;
    heading: string;
    description: string;
    sliderLabel: string;
    traysUnit: string;
    resultTitle: string;
    resultDesc: (containers: number, weightKg: number) => string;
    orderCta: string;
  };
  testimonialsSection: {
    kicker: string;
    heading: string;
    reviews: {
      quote: string;
      author: string;
      role: string;
      location: string;
    }[];
  };
}

export const TRANSLATIONS: Record<Language, SiteContent> = {
  ar: {
    metaTitle: 'شركة الحلا الزراعية | جبنة بيضاء مغلية',
    companyName: 'شركة الحلا الزراعية',
    productName: 'جبنة بيضاء مغلية',
    tagline: 'جبنة محضرة من حليب بقري طازج ومبستر',
    heritageClaim: 'جبنة ع الأصول',
    naturalClaim: '100% طبيعي',
    location: 'فلسطين - الخليل - دورا',
    storageNote: 'تحفظ بعيداً عن أشعة الشمس والرطوبة',
    nav: {
      home: 'الرئيسية',
      product: 'المنتج والمواصفات',
      gallery: 'معرض الصور',
      products: 'المنتجات والسلة',
      quality: 'الجودة',
      contact: 'تواصل معنا',
      orderNow: 'اطلب الآن',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      mainNavLabel: 'التنقل الرئيسي',
      mobileNavLabel: 'قائمة الجوال',
      switchLabel: 'EN',
      switchAriaLabel: 'التبديل إلى اللغة الإنجليزية',
      recipes: 'وصفات',
      faq: 'أسئلة شائعة',
      calves: 'عجول لحم',
    },
    hero: {
      headline: 'جبنة بيضاء مغلية بمطّة أصيلة',
      descriptionPrefix: 'من إنتاج',
      descriptionSuffix:
        'الخيار الموثوق لمحلات الكنافة والحلويات والموزعين بفضل قوامها المتماسك ومكوناتها الطبيعية النقية.',
      ctaPrimary: 'اطلب عبر واتساب',
      ctaSecondary: 'استعراض المواصفات',
      imageAlt:
        'كنافة ذهبية ساخنة مع جبنة بيضاء مغلية مطاطية من شركة الحلا الزراعية',
    },
    keySpecs: [
      {
        value: '20 كغم',
        label: 'الوزن الصافي',
        detail: 'العبوة الكاملة مع المحلول الملحي الحافظ',
      },
      {
        value: '11 كغم',
        label: 'الوزن المصفى',
        detail: 'صافي وزن قوالب الجبنة البيضاء المغلية',
      },
      {
        value: '24%',
        label: 'نسبة الدسم',
        detail: 'قوام غني ومطّة متماسكة مثالية للخبز والحلويات',
      },
      {
        value: '12 شهراً',
        label: 'مدة الصلاحية',
        detail: 'صالحة لمدة عام كامل من تاريخ الإنتاج',
      },
    ],
    productSection: {
      kicker: 'المنتج الرئيسي · جبنة ع الأصول',
      heading: 'جبنة بيضاء مغلية بجودة واضحة من أول نظرة',
      description:
        'جبنة محضرة من حليب بقري طازج ومبستر، بقوالب نقية ومرتبة تمنحك نتيجة ثابتة سواء في صواني الكنافة الساخنة أو في التوزيع التجاري اليومي.',
      zoomLabel: (caption) => `تكبير صورة: ${caption}`,
      closeLightbox: 'إغلاق معاينة الصورة',
      gallery: [
        {
          id: 'cheese-blocks',
          src: IMAGES.cheeseBlocks,
          alt: 'قوالب جبنة بيضاء مغلية مرتبة ونقية من إنتاج شركة الحلا الزراعية',
          caption: 'قوالب جبنة بيضاء مغلية متماسكة',
          subtitle: 'تقطيع نظيف ولون ناصع جاهز للاستخدام والتقطيع',
        },
        {
          id: 'kunafa-tray',
          src: IMAGES.kunafaTray,
          alt: 'صينية كنافة ذهبية محشوة بالجبنة البيضاء المطاطية مع الفستق الحلبي',
          caption: 'مطّة مثالية للكنافة والحلويات الساخنة',
          subtitle: 'تذوب بسلاسة وتمنح خيوطاً طويلة دون انفصال السوائل',
        },
        {
          id: 'fresh-milk',
          src: IMAGES.freshMilk,
          alt: 'حليب بقري طازج ومبستر مع مكعبات جبنة بيضاء طبيعية',
          caption: 'محضرة من حليب بقري طازج ومبستر',
          subtitle: 'مكونات بسيطة وطبيعية 100% بطعم بلدي أصيل',
        },
      ],
      cardTitle: 'بطاقة المنتج الرسمية',
      cardSubtitle: 'البيانات المعتمدة كما تظهر على عبوة شركة الحلا الزراعية',
      tabsAriaLabel: 'تفاصيل المنتج',
      tabs: {
        specs: 'المواصفات والأوزان',
        ingredients: 'المكونات الطبيعية',
        storage: 'إرشادات الحفظ',
      },
      specRows: [
        { label: 'اسم المنتج', value: 'جبنة بيضاء مغلية' },
        { label: 'الشركة المنتجة', value: 'شركة الحلا الزراعية' },
        { label: 'الوزن الصافي', value: '20 كغم' },
        { label: 'الوزن المصفى', value: '11 كغم' },
        { label: 'نسبة الدسم', value: '24%' },
        { label: 'مدة الصلاحية', value: 'عام واحد من تاريخ الإنتاج' },
        { label: 'بلد ومنطقة الإنتاج', value: 'فلسطين - الخليل - دورا' },
      ],
      ingredients: [
        {
          index: '01.',
          title: 'حليب بقري طازج ومبستر',
          description:
            'الأساس الوحيد لقوام الجبنة المتماسك وطعمها الطبيعي المتوازن.',
        },
        {
          index: '02.',
          title: 'ماء نقي',
          description:
            'يُستخدم ضمن مراحل التحضير والحفظ لضمان نقاء الطعم وجودة المحلول.',
        },
        {
          index: '03.',
          title: 'ملح وملح طعام',
          description:
            'بكميات مدروسة تمنح الجبنة توازناً في النكهة وتحافظ عليها لمدة عام كامل.',
        },
        {
          index: '04.',
          title: 'منفحة',
          description:
            'تساعد على تكوين الخثرة الطبيعية ومنح الجبنة ليونة ومطّة مثالية عند التسخين.',
        },
      ],
      storagePoints: [
        {
          number: '01.',
          title: 'بعيداً عن أشعة الشمس والرطوبة',
          description:
            'تحفظ بعيداً عن أشعة الشمس والرطوبة للحفاظ على سلامة العبوة وجودة الجبنة طوال فترة الصلاحية.',
        },
        {
          number: '02.',
          title: 'الحفاظ على المحلول الملحي',
          description:
            'تبقى قوالب الجبنة مغمورة داخل المحلول الملحي الحافظ حتى وقت التحضير أو التقطيع.',
        },
        {
          number: '03.',
          title: 'التحلية قبل إعداد الكنافة',
          description:
            'تُقطع الشرائح وتُنقع في ماء نقي مع تبديله حسب درجة الملوحة المطلوبة للحصول على مطّة متماسكة ونكهة متوازنة.',
        },
      ],
    },
    qualitySection: {
      kicker: 'معايير الإنتاج · 100% طبيعي',
      heading: 'صنعة تقليدية ومكونات صافية تدوم جودتها طوال العام',
      pillars: [
        {
          number: '01.',
          title: 'حليب بقري طازج ومبستر',
          body: 'نعتمد في إنتاج الجبنة البيضاء المغلية على حليب بقري طازج خضع لعملية بسترة كاملة لضمان السلامة الغذائية وثبات النكهة في كل عبوة.',
        },
        {
          number: '02.',
          title: 'مكونات طبيعية 100%',
          body: 'خلطة صافية وواضحة تقتصر على الحليب الطازج المبستر والماء والملح والمنفحة دون أي إضافات معقدة أو بدائل مصنّعة.',
        },
        {
          number: '03.',
          title: 'جبنة ع الأصول بمطّة متوازنة',
          body: 'نسبة الدسم البالغة 24% تمنح الجبنة مرونة عالية ومطّة محببة عند التحضير في الكنافة النابلسية والمعجنات الساخنة.',
        },
        {
          number: '04.',
          title: 'تعبئة عملية وصلاحية عام كامل',
          body: 'تتوفر بوزن صافي 20 كغم ووزن مصفى 11 كغم لتلبية احتياجات المحلات والتجار، مع حفظ ممتاز يصل إلى عام من تاريخ الإنتاج.',
        },
      ],
      useCasesLabel: 'الاستخدامات المناسبة',
      useCasesAriaLabel: 'فئات العملاء',
      useCases: [
        {
          id: 'kunafa',
          label: 'محلات الكنافة والحلويات',
          heading: 'مطّة ثابتة ونكهة متوازنة في كل صينية',
          summary:
            'تم تطوير الجبنة البيضاء المغلية من شركة الحلا الزراعية لتمنح محلات الكنافة والحلويات الشرقية قواماً متماسكاً ومطّة طويلة ترضي الزبائن.',
          points: [
            'سهولة التحلية بالنقع المتوازن قبل الاستخدام في صواني الكنافة.',
            'ذوبان ناعم ومتجانس بفضل نسبة دسم 24% وحليب بقري طازج ومبستر.',
            'لون أبيض ناصع يحافظ على شكل الكنافة والحلويات بعد الخبز.',
          ],
        },
        {
          id: 'wholesale',
          label: 'الموزعون وتجار الجملة',
          heading: 'عبوة تجارية موثوقة وسهلة التخزين',
          summary:
            'وزن صافي 20 كغم وصافٍ مصفى 11 كغم يوفّران كفاءة ممتازة في النقل والتوزيع والتخزين للمتاجر والمحلات في مختلف المناطق.',
          points: [
            'صلاحية لمدة عام كامل من تاريخ الإنتاج عند الحفظ بعيداً عن الشمس والرطوبة.',
            'معلومات واضحة ومطبوعة بالكامل على العبوة تشمل الأوزان والمكونات ونسبة الدسم.',
            'تواصل مباشر وسريع مع فريق الشركة عبر الهاتف أو واتساب لتنسيق الكميات.',
          ],
        },
        {
          id: 'kitchens',
          label: 'المطاعم والمخابز',
          heading: 'مكون أساسي متعدد الاستخدامات اليومية',
          summary:
            'تناسب الفطائر والمعجنات والمناقيش والوجبات الساخنة التي تتطلب جبنة طبيعية متماسكة وسهلة التقطيع والبشر.',
          points: [
            'قوالب نظيفة ومرتبة يسهل تقطيعها وتقسيمها حسب الحاجة اليومية.',
            'نكهة طبيعية صافية تنسجم مع الأعشاب والبهارات والخبز الطازج.',
            'مصدر ثابت الجودة من إنتاج شركة الحلا الزراعية في فلسطين - الخليل - دورا.',
          ],
        },
      ],
      inquireCta: 'استفسر عن التوريد والكميات',
    },
    contactSection: {
      kicker: 'تواصل مباشر',
      heading: 'للطلبات والتوزيع بالجملة',
      description:
        'يسعد فريق شركة الحلا الزراعية بالرد على استفسارات المحلات والتجار وتنسيق طلبات الجبنة البيضاء المغلية مباشرة عبر الهاتف أو واتساب أو البريد الإلكتروني.',
      addressLabel: 'موقع الشركة والمزرعة',
      primaryPhoneLabel: 'هاتف وواتساب',
      secondaryPhoneLabel: 'هاتف التواصل',
      emailLabel: 'البريد الإلكتروني',
      copy: 'نسخ',
      copied: 'تم النسخ',
      copyWhatsappAria: 'نسخ رقم الواتساب',
      copyPhoneAria: 'نسخ رقم الهاتف',
      copyEmailAria: 'نسخ البريد الإلكتروني',
      formTitle: 'أرسل طلبك أو استفسارك',
      formSubtitlePrefix:
        'املأ البيانات التالية لتجهيز رسالة منظمة وإرسالها مباشرة عبر واتساب على الرقم',
      formSubtitleSuffix: '.',
      nameLabel: 'الاسم أو اسم المحل',
      namePlaceholder: 'مثال: حلويات الخليل',
      phoneLabel: 'رقم الهاتف',
      phonePlaceholder: '0599-000000',
      businessLabel: 'نوع النشاط',
      businessTypes: [
        'محل كنافة وحلويات',
        'موزع / تاجر جملة',
        'مطعم / مخبز',
        'طلب شخصي / استفسار عام',
      ],
      cityLabel: 'المدينة / المنطقة (اختياري)',
      cityPlaceholder: 'مثال: دورا - الخليل',
      quantityLabel: 'الكمية المطلوبة (اختياري)',
      quantityPlaceholder: 'مثال: 5 عبوات (وزن صافي 20 كغم)',
      notesLabel: 'ملاحظات إضافية (اختياري)',
      notesPlaceholder: 'اذكر موعد التوصيل المناسب أو أي استفسار عن الأسعار...',
      errorName: 'يرجى إدخال الاسم أو اسم المحل.',
      errorPhone: 'يرجى إدخال رقم هاتف صحيح للتواصل.',
      submitButton: 'تجهيز الطلب عبر واتساب',
      emailAlternative: 'أو راسلنا عبر البريد الإلكتروني',
      successTitle: 'تم تجهيز رسالتك بنجاح',
      successDescription:
        'اضغط على الزر بالأسفل لفتح محادثة واتساب مع شركة الحلا الزراعية وإرسال تفاصيل طلبك مباشرة.',
      sendWhatsappNow: 'إرسال عبر واتساب الآن',
      editOrder: 'تعديل الطلب',
      whatsappGreeting: ({
        name,
        phone,
        businessType,
        city,
        quantity,
        notes,
      }) => {
        const lines = [
          'مرحباً شركة الحلا الزراعية،',
          'أرغب بالاستفسار عن منتج جبنة بيضاء مغلية.',
          `الاسم: ${name}`,
          `رقم الهاتف: ${phone}`,
          `نوع النشاط: ${businessType}`,
        ];
        if (city) lines.push(`المدينة / المنطقة: ${city}`);
        if (quantity) lines.push(`الكمية المطلوبة: ${quantity}`);
        if (notes) lines.push(`ملاحظات: ${notes}`);
        return lines.join('\n');
      },
    },
    footer: {
      rights: (year) => `© ${year} شركة الحلا الزراعية. جميع الحقوق محفوظة.`,
    },
    gallerySection: {
      kicker: 'معرض الصور التفاعلي',
      heading: 'جولة بصرية في مرافق الإنتاج والمزرعة ومصنع دورا',
      description: 'استكشف بيئة العمل ومرافقنا المتطورة في فلسطين - الخليل - دورا، من حقول الحليب الطازج وحتى قوالب الجبنة البيضاء المغلية.',
      categories: [
        { id: 'all', label: 'جميع الصور' },
        { id: 'factory', label: 'مصنع دورا ومرافق الإنتاج' },
        { id: 'farm', label: 'المزرعة والحقول' },
        { id: 'products', label: 'منتجات الجبنة والكنافة' },
      ],
      items: [
        {
          id: 'gallery-factory',
          category: 'factory',
          src: IMAGES.factoryInterior,
          alt: 'منظر داخلي لمصنع ومرافق الإنتاج الحديثة لشركة الحلا الزراعية في دورا',
          caption: 'خطوط الإنتاج والتعقيم بمصنع دورا',
          subtitle: 'أحدث أحواض البسترة ومواصفات السلامة الغذائية العالمية',
        },
        {
          id: 'gallery-farm',
          category: 'farm',
          src: IMAGES.farmFields,
          alt: 'مزرعة الأبقار وحقول الحليب الطازج في مرتفعات دورا الخليل',
          caption: 'مزارع الحليب الطازج في دورا',
          subtitle: 'مراعٍ خضراء ورعاية بيطرية لضمان أجود أنواع الحليب',
        },
        {
          id: 'gallery-cheese',
          category: 'products',
          src: IMAGES.cheeseBlocks,
          alt: 'قوالب جبنة بيضاء مغلية مرتبة',
          caption: 'قوالب الجبنة البيضاء المغلية',
          subtitle: 'وزن صافي 20 كغم وصافٍ مصفى 11 كغم بنسبة دسم 24%',
        },
        {
          id: 'gallery-kunafa',
          category: 'products',
          src: IMAGES.kunafaTray,
          alt: 'صينية كنافة مطاطية ولذيذة',
          caption: 'مطّة الكنافة الأصيلة',
          subtitle: 'ذوبان ناعم وخيوط متماسكة لجميع محلات الحلويات',
        },
        {
          id: 'gallery-milk',
          category: 'products',
          src: IMAGES.freshMilk,
          alt: 'حليب طازج ومبستر',
          caption: 'حليب بقري طازج ومبستر',
          subtitle: 'المكون الرئيسي الخالي من أي بدائل مصنّعة',
        },
      ],
    },
    productsSection: {
      kicker: 'قائمة المنتجات والطلبات',
      heading: 'اختر احتياجك وأضفه مباشرة إلى السلة',
      description: 'نوفر عبوات مخصصة لمحلات الكنافة، والموزعين، وتجار الجملة مع إمكانية مراجعة السلة وإرسال الطلب عبر واتساب.',
      addToCart: 'أضف إلى السلة',
      viewCart: 'عرض السلة',
      cartTitle: 'سلة الطلبات',
      emptyCart: 'سلة الطلبات فارغة حالياً.',
      total: 'المجموع الإجمالي:',
      checkoutWhatsapp: 'إرسال الطلب عبر واتساب',
      closeCart: 'إغلاق',
      orderWhatsapp: 'اطلب عبر واتساب',
      priceNote: 'السعر يُؤكَّد عند الطلب عبر واتساب',
      items: [
        {
          id: 'prod-1',
          name: 'عبوة جبنة بيضاء مغلية تجارية (20 كغم)',
          unit: 'عبوة',
          description: 'الوزن الصافي 20 كغم (الوزن المصفى 11 كغم)، مع المحلول الملحي الحافظ. صالحة لمدة عام.',
          image: IMAGES.cheeseBlocks,
          badge: 'الأكثر طلباً للتجار',
          weight: '20 كغم صافي · 11 كغم مصفى',
        },
        {
          id: 'prod-2',
          name: 'صندوق جبنة بيضاء مغلية (تجزئة ممتازة)',
          unit: 'صندوق',
          description: 'مناسب للمحلات والمطاعم والمطابخ، قوالب نظيفة وسهلة التقطيع بنسبة دسم 24%.',
          image: IMAGES.kunafaTray,
          badge: 'مناسب للمطاعم',
        },
        {
          id: 'prod-3',
          name: 'حليب بقري طازج ومبستر (5 لتر)',
          unit: 'عبوة',
          description: 'حليب نقي 100% خاضع للبسترة لضمان أفضل طعم وجودة للمنتجات اليومية.',
          image: IMAGES.freshMilk,
          badge: 'طازج يومياً',
          weight: '5 لتر',
        },
      ],
    },
    estimatorSection: {
      kicker: 'حاسبة التوريد للتجار',
      heading: 'احسب كمية الجبنة المناسبة لإنتاج الكنافة والمعجنات يومياً',
      description: 'أدخل عدد صواني الكنافة أو الوجبات التي تحضرها يومياً لنقترح عليك عدد العبوات التجارية (20 كغم) المطلوبة.',
      sliderLabel: 'عدد صواني الكنافة اليومية:',
      traysUnit: 'صينية / يومياً',
      resultTitle: 'الكمية المقترحة للتوريد الأسبوعي:',
      resultDesc: (c, w) => `تحتاج تقريباً إلى ${c} عبوات تجارية (وزن مصفى إجمالي ${w} كغم) لتغطية احتياجات عملك بكفاءة ودون انقطاع.`,
      orderCta: 'اطلب الكمية المقترحة الآن عبر واتساب',
    },
    testimonialsSection: {
      kicker: 'آراء الشركاء والخبراء',
      heading: 'ما يقوله شيفات الكنافة وموزعو الجملة عن جبنة الحلا',
      reviews: [
        {
          quote: 'جبنة الحلا هي الخيار الأول في محلنا، مطّة طويلة لا تنقطع وقوام متماسك وذوبان ناعم يعجب جميع الزبائن.',
          author: 'أبو أحمد التميمي',
          role: 'معلم كنافة وحلويات',
          location: 'الخليل',
        },
        {
          quote: 'التغليف بعبوة 20 كغم مع المحلول الملحي الحافظ والصلاحية لعام كامل وفّرت علينا الكثير في التخزين والتوزيع.',
          author: 'مهند الشريف',
          role: 'موزع معتمد',
          location: 'دورا - الخليل',
        },
        {
          quote: 'نقاء الحليب الطازج المبستر يظهر بوضوح في النكهة البلدية الأصيلة. أفضل جبنة بيضاء مغلية في فلسطين.',
          author: 'شيف خالد القواسمي',
          role: 'مسؤول مطبخ معجنات',
          location: 'بيت لحم',
        },
      ],
    },
    trustBar: {
      items: [
        { title: 'طبيعي 100%', detail: 'حليب وماء وملح ومنفحة فقط' },
        { title: 'حليب بقري مبستر', detail: 'طازج وبسترة كاملة' },
        { title: 'صلاحية عام كامل', detail: 'من تاريخ الإنتاج' },
        { title: 'طلب وتوزيع بالجملة', detail: 'تواصل مباشر عبر واتساب' },
      ],
    },
    floatingWhatsapp: {
      label: 'اطلب عبر واتساب',
      message:
        'مرحباً شركة الحلا الزراعية، أرغب بطلب جبنة بيضاء مغلية. المنتج: ____، الكمية: ____، المدينة: ____.',
    },
    themeToggle: {
      toDark: 'تفعيل الوضع الليلي',
      toLight: 'تفعيل الوضع النهاري',
    },
    wholesaleForm: {
      kicker: 'طلب جملة سريع',
      heading: 'اطلب كميتك برسالة واتساب جاهزة',
      description:
        'عبّئ البيانات الأساسية وسنجهّز لك رسالة منظمة ترسلها مباشرة إلى فريق الشركة.',
      nameLabel: 'الاسم أو اسم المحل',
      namePlaceholder: 'مثال: حلويات الخليل',
      cityLabel: 'المدينة / المنطقة',
      cityPlaceholder: 'مثال: دورا - الخليل',
      productLabel: 'المنتج',
      quantityLabel: 'الكمية',
      quantityPlaceholder: 'مثال: 5 عبوات',
      submitButton: 'إرسال الطلب عبر واتساب',
      errorName: 'يرجى إدخال الاسم أو اسم المحل.',
      message: ({ name, city, product, quantity }) => {
        const lines = [
          'مرحباً شركة الحلا الزراعية،',
          'أرغب بطلب جملة:',
          `الاسم: ${name}`,
          `المنتج: ${product}`,
        ];
        if (quantity) lines.push(`الكمية: ${quantity}`);
        if (city) lines.push(`المدينة / المنطقة: ${city}`);
        lines.push('يرجى إفادتنا بالسعر وتفاصيل التوصيل.');
        return lines.join('\n');
      },
    },
    orderWizard: {
      kicker: 'اطلب بخيارات سريعة',
      heading: 'اختر طلبك بضغطات، ونجهّز لك رسالة مرتبة',
      description:
        'بدون كتابة طويلة: اختر المنتج والكمية والمدينة من الخيارات، راجع ملخص طلبك، وأرسله واتساب برسالة منسقة جاهزة.',
      productLabel: 'المنتج',
      quantityLabel: 'الكمية',
      orderTypeLabel: 'نوع الطلب',
      orderTypes: ['جملة', 'مفرق'],
      deliveryLabel: 'الاستلام',
      deliveryOptions: ['توصيل', 'استلام من الشركة', 'نتفق واتساب'],
      cityLabel: 'المدينة / المنطقة',
      cities: ['دورا', 'الخليل', 'بيت لحم', 'رام الله', 'نابلس', 'أخرى'],
      otherCity: 'أخرى',
      cityPlaceholder: 'اكتب مدينتك',
      nameLabel: 'الاسم أو اسم المحل',
      namePlaceholder: 'مثال: حلويات الخليل',
      notesLabel: 'ملاحظات (اختياري)',
      notesPlaceholder: 'أي تفاصيل إضافية؟',
      summaryTitle: 'ملخص طلبك',
      submitButton: 'إرسال الطلب عبر واتساب',
      directWhatsapp: 'أو افتح واتساب مباشرة بدون نموذج',
      errorName: 'يرجى إدخال الاسم أو اسم المحل.',
      errorCity: 'يرجى كتابة المدينة.',
      kgUnit: 'كغم',
      messageTitle: '🧾 *طلب جديد — شركة الحلا الزراعية*',
      messageClosing: 'يرجى تأكيد التوفر والتفاصيل. شكرًا 🌿',
    },
    whereToFind: {
      kicker: 'التوزيع',
      heading: 'وين بتلاقينا؟',
      description:
        'ننتج في دورا - الخليل، وننسّق طلبات الجملة والتوزيع للمحلات والتجار مباشرة عبر الهاتف وواتساب.',
      emptyNote:
        'قائمة نقاط البيع المعتمدة قيد التحديث. للطلب أو الاستفسار عن أقرب نقطة توزيع، تواصل معنا وسندلّك.',
      cta: 'اسأل عن أقرب نقطة توزيع',
    },
    calvesSection: {
      kicker: 'من مزرعتنا',
      heading: 'عجول لحم للبيع — البيع بالكيلو',
      description:
        'عجول لحم جاهزة للبيع بالكيلو من شركة الحلا الزراعية في دورا - الخليل. للاستفسار عن التوفر وتفاصيل الشراء، تواصل معنا مباشرة عبر واتساب.',
      badge: 'البيع بالكيلو',
      features: [
        {
          title: 'تربية محلية',
          detail: 'عجول تُربّى محليًا في دورا - الخليل ضمن عمل الشركة الزراعي.',
        },
        {
          title: 'تغذية ورعاية',
          detail: 'اهتمام بالتغذية والرعاية اليومية حتى يكون العجل جاهزًا للبيع.',
        },
        {
          title: 'معاينة ووزن قبل الشراء',
          detail:
            'نسّق معنا عبر واتساب لترتيب المعاينة والوزن والاتفاق على التفاصيل قبل إتمام الشراء.',
        },
      ],
      note: 'التوفر والتفاصيل تُؤكَّد عند التواصل، والتفاصيل تُعرف بالاستفسار عبر واتساب.',
      cta: 'استفسر عبر واتساب',
      whatsappMessage:
        'مرحبًا شركة الحلا الزراعية، بدي أستفسر عن عجول لحم للبيع بالكيلو. الكمية / الوزن المطلوب: ... المدينة: ... يرجى إفادتي بالتوفر والتفاصيل.',
      offers: [
        {
          id: 'calves',
          title: 'عجول لحم للبيع',
          detail: 'عجل حي من مزرعتنا، يُباع بالوزن بعد المعاينة والاتفاق على التفاصيل.',
          points: ['تربية محلية في دورا - الخليل', 'معاينة ووزن قبل الشراء', 'الاستفسار والتنسيق عبر واتساب'],
          cta: 'اطلب عجلًا حيًا',
          image: '/calves-live.svg',
          imageAlt: 'عجول لحم في مزرعة',
        },
        {
          id: 'calf-meat',
          title: 'لحم عجول بالكيلو',
          detail: 'لحم عجول يُطلب بالكيلو حسب حاجتك، وتُؤكَّد التفاصيل عند التواصل.',
          points: ['الطلب بالكيلو', 'اختر الكمية من الخيارات', 'التأكيد والتنسيق عبر واتساب'],
          cta: 'اطلب لحم عجول',
          image: '/calf-meat.svg',
          imageAlt: 'قطع لحم عجل طازجة',
        },
      ],
      stepsTitle: 'كيف تشتري؟',
      purchaseSteps: [
        { title: 'اختر من الخيارات', detail: 'عجل حي بالوزن أو لحم عجول بالكيلو، وحدد الكمية ومدينتك من نموذج الطلب.' },
        { title: 'أكّد على واتساب', detail: 'بيوصلك ملخص طلبك جاهز على واتساب، ومنأكد معك التوفر والتفاصيل.' },
        { title: 'معاينة ووزن', detail: 'للعجل الحي مننسّق المعاينة والوزن قبل إتمام الشراء، وكل التفاصيل بالاتفاق.' },
      ],
      farm: {
        kicker: 'مزرعتنا',
        heading: 'عندنا مزرعة أبقار وعجول',
        description:
          'من المزرعة إلى المنتج: أبقار الحليب لجبنتنا البيضاء المغلية، وعجول اللحم للبيع بالوزن ولحم العجول بالكيلو — تربية محلية ورعاية وتغذية يومية في دورا - الخليل.',
        steps: [
          { title: 'أبقار الحليب', detail: 'حليب بقري طازج لجبنة الحلا البيضاء المغلية.' },
          { title: 'عجول اللحم', detail: 'عجول تُربّى عندنا وتُعرض للبيع بالوزن أو لحمًا بالكيلو.' },
          { title: 'رعاية وتغذية', detail: 'اهتمام يومي بالتغذية والرعاية ضمن عملنا الزراعي المحلي.' },
        ],
        calvesLink: 'شوف عروض العجول',
        orderLink: 'اطلب بالخيارات',
        mapLink: 'موقع الشركة والمزرعة على الخريطة — دورا، الخليل',
      },
    },
    recipesSection: {
      kicker: 'وصفات بالجبنة البيضاء المغلية',
      heading: 'من صينية الكنافة إلى الفطائر',
      description:
        'أفكار عامة لتحضير أطباق معروفة بالجبنة البيضاء المغلية، بعد تحليتها بالنقع حسب الذوق.',
      items: [
        {
          title: 'كنافة نابلسية بالجبنة',
          intro:
            'الطبق الأشهر للجبنة البيضاء المغلية، بمطّة طويلة وقشرة ذهبية مقرمشة.',
          steps: [
            'حلّي شرائح الجبنة بنقعها في ماء نقي مع تبديل الماء حتى تصل الملوحة لذوقك، ثم صفّها جيداً.',
            'افرد عجينة الكنافة المفروكة بالسمن في صينية، ووزّع الجبنة فوقها بطبقة متساوية.',
            'اخبز على نار هادئة مع تدوير الصينية حتى تحمرّ الأطراف وتذوب الجبنة.',
            'اقلّبها على طبق التقديم، واسقها بالقطر الساخن، وزيّنها بالفستق الحلبي.',
          ],
          tip: 'تصفية الجبنة جيداً بعد النقع تحافظ على قرمشة الكنافة وتمنع انفصال السوائل.',
        },
        {
          title: 'فطائر ومعجنات بالجبنة',
          intro:
            'حشوة متماسكة سهلة التقطيع والبشر للفطائر والمناقيش والبرك.',
          steps: [
            'ابشر الجبنة أو فتّتها بعد تحليتها وتصفيتها، واخلطها مع بقدونس أو نعناع حسب الذوق.',
            'احشُ أقراص العجين وأغلق أطرافها جيداً حتى لا تتسرب الحشوة.',
            'اخبز في فرن ساخن حتى ينتفخ العجين ويحمرّ وجهه.',
            'قدّمها ساخنة لتستمتع بذوبان الجبنة ومطّتها.',
          ],
          tip: 'إضافة رشة سمسم أو حبة البركة على الوجه تمنح نكهة وشكلاً أجمل.',
        },
        {
          title: 'قطايف وحلويات مقلية بالجبنة',
          intro:
            'حشوة حلوة مالحة متوازنة للقطايف والحلويات الشرقية الموسمية.',
          steps: [
            'حلّي الجبنة بالنقع ثم صفّها وفتّتها ناعماً.',
            'احشُ أقراص القطايف وأغلقها بإحكام من الأطراف.',
            'اقلها في زيت ساخن حتى تذهبّ، أو اخبزها لخيار أخف.',
            'غمّسها سريعاً في قطر بارد وقدّمها فوراً.',
          ],
          tip: 'إغلاق الأطراف جيداً وتصفية الجبنة يمنعان فتح القطايف أثناء القلي.',
        },
      ],
    },
    faqSection: {
      kicker: 'أسئلة شائعة',
      heading: 'كل ما تريد معرفته قبل الطلب',
      items: [
        {
          question: 'كيف أحفظ الجبنة البيضاء المغلية؟',
          answer:
            'تحفظ بعيداً عن أشعة الشمس والرطوبة، وتبقى القوالب مغمورة في المحلول الملحي الحافظ حتى وقت التحضير أو التقطيع. مدة الصلاحية عام كامل من تاريخ الإنتاج.',
        },
        {
          question: 'كيف أجهّز الجبنة للكنافة؟',
          answer:
            'تُقطع الشرائح وتُنقع في ماء نقي مع تبديله حسب درجة الملوحة المطلوبة، ثم تُصفّى جيداً قبل فردها على الكنافة للحصول على مطّة متماسكة ونكهة متوازنة.',
        },
        {
          question: 'ما هي أوزان العبوات ونسبة الدسم؟',
          answer:
            'العبوة التجارية وزنها الصافي 20 كغم والوزن المصفى 11 كغم، ونسبة الدسم 24%.',
        },
        {
          question: 'هل يوجد توصيل أو توزيع لمدينتي؟',
          answer:
            'ننسّق طلبات الجملة والتوزيع للمحلات والتجار مباشرة. تواصل معنا عبر واتساب أو الهاتف لمعرفة إمكانية التوصيل إلى مدينتك ومواعيده.',
        },
        {
          question: 'ما الحد الأدنى لطلب الجملة وما الأسعار؟',
          answer:
            'تختلف الكميات والأسعار حسب المنتج والمدينة. تواصل معنا عبر واتساب وسنؤكد لك الحد الأدنى والسعر وتفاصيل التوصيل قبل تأكيد الطلب.',
        },
        {
          question: 'من ماذا تُصنع الجبنة؟',
          answer:
            'من حليب بقري طازج ومبستر مع الماء والملح والمنفحة فقط، دون بدائل مصنّعة.',
        },
      ],
    },
    earthZoom: {
      startJourney: 'ابدأ رحلة الانتقال من الفضاء للمصنع',
      skipIntro: 'تخطي العرض وانتقل للموقع',
      replayIntro: 'إعادة عرض رحلة الكرة الأرضية',
      earthTitle: 'الكرة الأرضية من الفضاء الخارجي',
      zoomMessage: 'جاري النزول السلس نحو فلسطين · الخليل · دورا — مقر شركة الحلا الزراعية',
      factoryBadge: 'مقر الإنتاج والمصنع الرئيسي',
    },
  },
  en: {
    metaTitle: 'Al-Hala Agricultural Company | Boiled White Cheese',
    companyName: 'Al-Hala Agricultural Co.',
    productName: 'Boiled White Cheese',
    tagline: "Prepared from fresh pasteurized cow's milk",
    heritageClaim: 'Traditional recipe',
    naturalClaim: '100% Natural',
    location: 'Palestine · Hebron · Dura',
    storageNote: 'Store away from sunlight and moisture',
    nav: {
      home: 'Home',
      product: 'Product & Specs',
      gallery: 'Gallery',
      products: 'Products & Cart',
      quality: 'Quality',
      contact: 'Contact',
      orderNow: 'Order Now',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      mainNavLabel: 'Main navigation',
      mobileNavLabel: 'Mobile menu',
      switchLabel: 'العربية',
      switchAriaLabel: 'Switch language to Arabic',
      recipes: 'Recipes',
      faq: 'FAQ',
      calves: 'Beef Calves',
    },
    hero: {
      headline: 'Boiled white cheese, authentic stretch',
      descriptionPrefix: 'Produced by',
      descriptionSuffix:
        'Trusted by kunafa shops, bakeries, and wholesale distributors for its firm texture, clean milky taste, and natural ingredients.',
      ctaPrimary: 'Order on WhatsApp',
      ctaSecondary: 'View Specifications',
      imageAlt:
        'Golden hot Palestinian kunafa with stretchy melted boiled white cheese from Al-Hala Agricultural Company',
    },
    keySpecs: [
      {
        value: '20 kg',
        label: 'Net Weight',
        detail: 'Full commercial container including preserving brine',
      },
      {
        value: '11 kg',
        label: 'Drained Weight',
        detail: 'Net weight of solid boiled white cheese blocks',
      },
      {
        value: '24%',
        label: 'Fat Content',
        detail: 'Rich consistency with reliable elastic melt for baking',
      },
      {
        value: '12 mo',
        label: 'Shelf Life',
        detail: 'Valid for one full year from production date',
      },
    ],
    productSection: {
      kicker: 'Flagship Product · Traditional recipe',
      heading: 'Boiled white cheese crafted for consistent results',
      description:
        "Prepared from fresh pasteurized cow's milk in cleanly cut blocks that deliver dependable texture in hot kunafa trays and daily wholesale supply.",
      zoomLabel: (caption) => `Enlarge image: ${caption}`,
      closeLightbox: 'Close image preview',
      gallery: [
        {
          id: 'cheese-blocks',
          src: IMAGES.cheeseBlocks,
          alt: 'Neatly arranged pure boiled white cheese blocks produced by Al-Hala Agricultural Company',
          caption: 'Firm, neatly cut cheese blocks',
          subtitle: 'Clean bright finish ready for slicing, soaking, and prep',
        },
        {
          id: 'kunafa-tray',
          src: IMAGES.kunafaTray,
          alt: 'Golden baked kunafa tray filled with stretchy melted white cheese and crushed pistachios',
          caption: 'Reliable stretch for kunafa & desserts',
          subtitle: 'Melts smoothly into long elastic strands without weeping',
        },
        {
          id: 'fresh-milk',
          src: IMAGES.freshMilk,
          alt: 'Fresh pasteurized cow milk carafe beside white boiled cheese cubes',
          caption: "Made from fresh pasteurized cow's milk",
          subtitle: 'Simple 100% natural ingredients with traditional flavor',
        },
      ],
      cardTitle: 'Official Product Sheet',
      cardSubtitle:
        'Verified specifications printed on Al-Hala Agricultural Co. packaging',
      tabsAriaLabel: 'Product details',
      tabs: {
        specs: 'Weights & Specs',
        ingredients: 'Natural Ingredients',
        storage: 'Storage Guide',
      },
      specRows: [
        { label: 'Product Name', value: 'Boiled White Cheese' },
        { label: 'Producer', value: 'Al-Hala Agricultural Company' },
        { label: 'Net Weight', value: '20 kg' },
        { label: 'Drained Weight', value: '11 kg' },
        { label: 'Fat Content', value: '24%' },
        { label: 'Shelf Life', value: '1 year from production date' },
        { label: 'Origin', value: 'Palestine · Hebron · Dura' },
      ],
      ingredients: [
        {
          index: '01.',
          title: "Fresh pasteurized cow's milk",
          description:
            'The sole foundation for our balanced dairy taste and firm white curd.',
        },
        {
          index: '02.',
          title: 'Pure water',
          description:
            'Used across preparation and brining to keep flavor clean and consistent.',
        },
        {
          index: '03.',
          title: 'Salt & table salt',
          description:
            'Measured accurately to balance taste and preserve quality for a full year.',
        },
        {
          index: '04.',
          title: 'Rennet',
          description:
            'Forms the natural curd structure and creates smooth elasticity when heated.',
        },
      ],
      storagePoints: [
        {
          number: '01.',
          title: 'Away from sunlight and moisture',
          description:
            'Store away from direct sunlight and moisture to protect packaging integrity and freshness throughout its shelf life.',
        },
        {
          number: '02.',
          title: 'Keep submerged in brine',
          description:
            'Leave cheese blocks submerged in their preserving brine until ready for slicing or soaking.',
        },
        {
          number: '03.',
          title: 'Desalting before kunafa baking',
          description:
            'Slice and soak in fresh water, changing water as needed to reach your preferred saltiness and elastic stretch.',
        },
      ],
    },
    qualitySection: {
      kicker: 'Production Standards · 100% Natural',
      heading: 'Traditional craft and pure ingredients built to last',
      pillars: [
        {
          number: '01.',
          title: "Fresh pasteurized cow's milk",
          body: "We produce our boiled white cheese from fresh cow's milk that undergoes complete pasteurization for food safety and dependable flavor in every batch.",
        },
        {
          number: '02.',
          title: '100% natural ingredients',
          body: 'A clean, transparent recipe made strictly from fresh pasteurized milk, water, salt, and rennet with no artificial substitutes.',
        },
        {
          number: '03.',
          title: 'Authentic stretch & texture',
          body: 'A 24% fat content gives our cheese smooth melting behavior and the classic elastic pull expected in Nabulsi kunafa and hot pastries.',
        },
        {
          number: '04.',
          title: 'Commercial pack & 1-year shelf life',
          body: 'Packed at 20 kg net weight (11 kg drained) to serve sweet shops and distributors efficiently with a full year of shelf life.',
        },
      ],
      useCasesLabel: 'Best Suited For',
      useCasesAriaLabel: 'Customer segments',
      useCases: [
        {
          id: 'kunafa',
          label: 'Kunafa & Sweets',
          heading: 'Consistent stretch and balanced taste in every tray',
          summary:
            'Crafted specifically so kunafa houses and pastry shops achieve a dependable melt, clean white color, and long elastic pull every service.',
          points: [
            'Easy desalting with balanced soaking prior to baking.',
            'Smooth, even melt powered by 24% fat and fresh pasteurized milk.',
            'Bright white curd that holds its presentation after syrup.',
          ],
        },
        {
          id: 'wholesale',
          label: 'Wholesalers',
          heading: 'Dependable commercial packaging made for storage',
          summary:
            'The 20 kg net / 11 kg drained pack format streamlines transport, pallet handling, and inventory planning across regional retailers.',
          points: [
            'One-year shelf life from production when stored away from sun and moisture.',
            'Complete, clear labeling of weights, fat percentage, and ingredients.',
            'Direct coordination by phone or WhatsApp for recurring bulk orders.',
          ],
        },
        {
          id: 'kitchens',
          label: 'Restaurants & Bakeries',
          heading: 'Versatile daily staple for savory and sweet menus',
          summary:
            'Ideal for flatbreads, fatayer, baked pastries, and hot dishes requiring firm, clean-cutting natural white cheese.',
          points: [
            'Uniform blocks that are quick to portion, slice, or crumble daily.',
            'Clean milky profile that pairs naturally with herbs and fresh dough.',
            'Consistent local production from Al-Hala Agricultural Co. in Dura, Hebron.',
          ],
        },
      ],
      inquireCta: 'Inquire About Wholesale Supply',
    },
    contactSection: {
      kicker: 'Direct Contact',
      heading: 'For orders and wholesale distribution',
      description:
        'Our team at Al-Hala Agricultural Company responds directly to sweet shops, retailers, and distributors via phone, WhatsApp, or email.',
      addressLabel: 'Company & farm location',
      primaryPhoneLabel: 'Phone & WhatsApp',
      secondaryPhoneLabel: 'Direct Line',
      emailLabel: 'Email',
      copy: 'Copy',
      copied: 'Copied',
      copyWhatsappAria: 'Copy WhatsApp number',
      copyPhoneAria: 'Copy phone number',
      copyEmailAria: 'Copy email address',
      formTitle: 'Send an order or inquiry',
      formSubtitlePrefix:
        'Fill in the details below to prepare a structured message ready to send via WhatsApp to',
      formSubtitleSuffix: '.',
      nameLabel: 'Full name or shop name',
      namePlaceholder: 'e.g. Hebron Sweets Bakery',
      phoneLabel: 'Phone number',
      phonePlaceholder: '0599-000000',
      businessLabel: 'Business type',
      businessTypes: [
        'Kunafa & Sweets Shop',
        'Distributor / Wholesaler',
        'Restaurant / Bakery',
        'Personal Order / General Inquiry',
      ],
      cityLabel: 'City / Area (optional)',
      cityPlaceholder: 'e.g. Dura, Hebron',
      quantityLabel: 'Estimated quantity (optional)',
      quantityPlaceholder: 'e.g. 5 containers (20 kg net)',
      notesLabel: 'Additional notes (optional)',
      notesPlaceholder:
        'Share your preferred delivery schedule or pricing questions...',
      errorName: 'Please enter your name or shop name.',
      errorPhone: 'Please enter a valid phone number.',
      submitButton: 'Prepare WhatsApp Order',
      emailAlternative: 'Or email us directly',
      successTitle: 'Your message is ready',
      successDescription:
        'Click below to open WhatsApp with Al-Hala Agricultural Company and send your order details directly.',
      sendWhatsappNow: 'Open WhatsApp Now',
      editOrder: 'Edit details',
      whatsappGreeting: ({
        name,
        phone,
        businessType,
        city,
        quantity,
        notes,
      }) => {
        const lines = [
          'Hello Al-Hala Agricultural Company,',
          'I would like to inquire about Boiled White Cheese.',
          `Name: ${name}`,
          `Phone: ${phone}`,
          `Business Type: ${businessType}`,
        ];
        if (city) lines.push(`City / Area: ${city}`);
        if (quantity) lines.push(`Quantity: ${quantity}`);
        if (notes) lines.push(`Notes: ${notes}`);
        return lines.join('\n');
      },
    },
    footer: {
      rights: (year) =>
        `© ${year} Al-Hala Agricultural Company. All rights reserved.`,
    },
    gallerySection: {
      kicker: 'Interactive Gallery',
      heading: 'Visual tour of our farm, factory, and dairy products',
      description: 'Explore our modern facilities and pastoral farm in Dura, Hebron, Palestine — from fresh milk pastures to packaged boiled white cheese.',
      categories: [
        { id: 'all', label: 'All Photos' },
        { id: 'factory', label: 'Dura Plant & Facility' },
        { id: 'farm', label: 'Pastoral Farm' },
        { id: 'products', label: 'Cheese & Kunafa' },
      ],
      items: [
        {
          id: 'gallery-factory',
          category: 'factory',
          src: IMAGES.factoryInterior,
          alt: 'Interior view of the modern dairy processing plant in Dura by Al-Hala Agricultural Co.',
          caption: 'Dura Plant Production Lines',
          subtitle: 'Advanced pasteurization vats meeting international food safety standards',
        },
        {
          id: 'gallery-farm',
          category: 'farm',
          src: IMAGES.farmFields,
          alt: 'Dairy farm and fresh milk pastures in the hills of Dura, Hebron',
          caption: 'Fresh Milk Farm in Dura',
          subtitle: 'Green pastures and professional veterinary care ensuring top quality milk',
        },
        {
          id: 'gallery-cheese',
          category: 'products',
          src: IMAGES.cheeseBlocks,
          alt: 'Neatly arranged boiled white cheese blocks',
          caption: 'Boiled White Cheese Blocks',
          subtitle: '20 kg net weight / 11 kg drained with 24% fat content',
        },
        {
          id: 'gallery-kunafa',
          category: 'products',
          src: IMAGES.kunafaTray,
          alt: 'Stretchy delicious kunafa tray',
          caption: 'Authentic Kunafa Stretch',
          subtitle: 'Smooth melting and elastic strands for sweet shops',
        },
        {
          id: 'gallery-milk',
          category: 'products',
          src: IMAGES.freshMilk,
          alt: 'Fresh pasteurized milk',
          caption: "Fresh Pasteurized Cow's Milk",
          subtitle: 'The essential natural base with no artificial substitutes',
        },
      ],
    },
    productsSection: {
      kicker: 'Product Catalog & Orders',
      heading: 'Select products & add directly to your cart',
      description: 'We supply customized packages for kunafa shops, distributors, and wholesalers with easy cart review and WhatsApp checkout.',
      addToCart: 'Add to Cart',
      viewCart: 'View Cart',
      cartTitle: 'Shopping Cart',
      emptyCart: 'Your cart is currently empty.',
      total: 'Total Amount:',
      checkoutWhatsapp: 'Send Order via WhatsApp',
      closeCart: 'Close',
      orderWhatsapp: 'Order on WhatsApp',
      priceNote: 'Price confirmed when ordering on WhatsApp',
      items: [
        {
          id: 'prod-1',
          name: 'Commercial Boiled White Cheese (20 kg)',
          unit: 'container',
          description: '20 kg net weight (11 kg drained) with preserving brine. 1 year shelf life.',
          image: IMAGES.cheeseBlocks,
          badge: 'Wholesale Bestseller',
          weight: '20 kg net · 11 kg drained',
        },
        {
          id: 'prod-2',
          name: 'Premium Boiled White Cheese Box',
          unit: 'box',
          description: 'Ideal for restaurants and kitchens, clean blocks with 24% fat content.',
          image: IMAGES.kunafaTray,
          badge: 'Best for Kitchens',
        },
        {
          id: 'prod-3',
          name: "Fresh Pasteurized Cow's Milk (5 L)",
          unit: 'pack',
          description: '100% pure pasteurized milk ensuring top flavor and quality.',
          image: IMAGES.freshMilk,
          badge: 'Daily Fresh',
          weight: '5 L',
        },
      ],
    },
    estimatorSection: {
      kicker: 'Wholesale Quantity Estimator',
      heading: 'Calculate your required cheese supply for daily baking',
      description: 'Enter your daily kunafa trays or pastry batches to estimate the recommended commercial containers needed.',
      sliderLabel: 'Daily Kunafa Trays:',
      traysUnit: 'trays / day',
      resultTitle: 'Recommended Weekly Supply:',
      resultDesc: (c, w) => `You need approximately ${c} commercial containers (${w} kg total drained weight) to keep your operations running smoothly.`,
      orderCta: 'Order Recommended Supply via WhatsApp',
    },
    testimonialsSection: {
      kicker: 'Partner & Chef Reviews',
      heading: 'What kunafa masters and wholesalers say about Al-Hala cheese',
      reviews: [
        {
          quote: 'Al-Hala cheese is our #1 choice. Long elastic stretch, firm structure, and smooth melt that pleases every customer.',
          author: 'Abu Ahmad Al-Tamimi',
          role: 'Master Kunafa Chef',
          location: 'Hebron',
        },
        {
          quote: 'The 20kg commercial pack with preserving brine and 1-year shelf life made our inventory and distribution effortless.',
          author: 'Muhannad Al-Sharif',
          role: 'Authorized Distributor',
          location: 'Dura, Hebron',
        },
        {
          quote: "The purity of fresh pasteurized milk shines through in the authentic country flavor. The best boiled white cheese in Palestine.",
          author: 'Chef Khaled Al-Qawasmi',
          role: 'Pastry Kitchen Manager',
          location: 'Bethlehem',
        },
      ],
    },
    trustBar: {
      items: [
        { title: '100% Natural', detail: 'Milk, water, salt & rennet only' },
        { title: 'Pasteurized Cow Milk', detail: 'Fresh, fully pasteurized' },
        { title: 'One-Year Shelf Life', detail: 'From production date' },
        { title: 'Wholesale Orders', detail: 'Direct contact on WhatsApp' },
      ],
    },
    floatingWhatsapp: {
      label: 'Order on WhatsApp',
      message:
        'Hello Al-Hala Agricultural Company, I would like to order boiled white cheese. Product: ____, Quantity: ____, City: ____.',
    },
    themeToggle: {
      toDark: 'Switch to dark mode',
      toLight: 'Switch to light mode',
    },
    wholesaleForm: {
      kicker: 'Quick Wholesale Order',
      heading: 'Order your quantity with a ready WhatsApp message',
      description:
        'Fill in the basics and we will prepare a structured message you can send directly to our team.',
      nameLabel: 'Name or shop name',
      namePlaceholder: 'e.g. Hebron Sweets',
      cityLabel: 'City / Area',
      cityPlaceholder: 'e.g. Dura, Hebron',
      productLabel: 'Product',
      quantityLabel: 'Quantity',
      quantityPlaceholder: 'e.g. 5 containers',
      submitButton: 'Send Order via WhatsApp',
      errorName: 'Please enter your name or shop name.',
      message: ({ name, city, product, quantity }) => {
        const lines = [
          'Hello Al-Hala Agricultural Company,',
          'I would like to place a wholesale order:',
          `Name: ${name}`,
          `Product: ${product}`,
        ];
        if (quantity) lines.push(`Quantity: ${quantity}`);
        if (city) lines.push(`City / Area: ${city}`);
        lines.push('Please share pricing and delivery details.');
        return lines.join('\n');
      },
    },
    orderWizard: {
      kicker: 'Order with quick options',
      heading: 'Tap your choices, we prepare a tidy message',
      description:
        'No long typing: pick the product, quantity, and city from the options, review your summary, and send it on WhatsApp as a formatted message.',
      productLabel: 'Product',
      quantityLabel: 'Quantity',
      orderTypeLabel: 'Order type',
      orderTypes: ['Wholesale', 'Retail'],
      deliveryLabel: 'Receiving',
      deliveryOptions: ['Delivery', 'Pickup from company', 'Agree on WhatsApp'],
      cityLabel: 'City / Area',
      cities: ['Dura', 'Hebron', 'Bethlehem', 'Ramallah', 'Nablus', 'Other'],
      otherCity: 'Other',
      cityPlaceholder: 'Type your city',
      nameLabel: 'Name or shop name',
      namePlaceholder: 'e.g. Hebron Sweets',
      notesLabel: 'Notes (optional)',
      notesPlaceholder: 'Any extra details?',
      summaryTitle: 'Your order summary',
      submitButton: 'Send order via WhatsApp',
      directWhatsapp: 'Or open WhatsApp directly without the form',
      errorName: 'Please enter your name or shop name.',
      errorCity: 'Please type your city.',
      kgUnit: 'kg',
      messageTitle: '🧾 *New order — Al-Hala Agricultural Company*',
      messageClosing: 'Please confirm availability and details. Thank you 🌿',
    },
    whereToFind: {
      kicker: 'Distribution',
      heading: 'Where to find us',
      description:
        'We produce in Dura, Hebron, and coordinate wholesale and distribution orders for shops and traders directly by phone and WhatsApp.',
      emptyNote:
        'Our list of approved sales points is being updated. Contact us to order or ask about the nearest distribution point.',
      cta: 'Ask about the nearest distribution point',
    },
    calvesSection: {
      kicker: 'From our farm',
      heading: 'Beef calves for sale — sold by the kilo',
      description:
        'Beef calves ready for sale by the kilo from Al-Hala Agricultural Company in Dura, Hebron. For availability and purchase details, contact us directly on WhatsApp.',
      badge: 'Sold by the kilo',
      features: [
        {
          title: 'Locally raised',
          detail: 'Calves raised locally in Dura, Hebron, as part of the company farm work.',
        },
        {
          title: 'Feeding & care',
          detail: 'Daily feeding and care until each calf is ready for sale.',
        },
        {
          title: 'Inspect & weigh before buying',
          detail:
            'Message us on WhatsApp to arrange inspection, weighing, and agreeing the details before purchase.',
        },
      ],
      note: 'Availability and details are confirmed on contact; details are shared on WhatsApp inquiry.',
      cta: 'Ask on WhatsApp',
      whatsappMessage:
        'Hello Al-Hala Agricultural Company, I would like to ask about beef calves sold by the kilo. Quantity / weight needed: ... City: ... Please share availability and details.',
      offers: [
        {
          id: 'calves',
          title: 'Beef calves for sale',
          detail: 'A live calf from our farm, sold by weight after inspection and agreeing the details.',
          points: ['Locally raised in Dura, Hebron', 'Inspect and weigh before buying', 'Ask and coordinate on WhatsApp'],
          cta: 'Order a live calf',
          image: '/calves-live.svg',
          imageAlt: 'Beef calves on a farm',
        },
        {
          id: 'calf-meat',
          title: 'Calf meat by the kilo',
          detail: 'Calf meat ordered by the kilo to suit your need, with details confirmed on contact.',
          points: ['Ordered by the kilo', 'Pick the quantity from the options', 'Confirmed and coordinated on WhatsApp'],
          cta: 'Order calf meat',
          image: '/calf-meat.svg',
          imageAlt: 'Fresh calf meat cuts',
        },
      ],
      stepsTitle: 'How to buy',
      purchaseSteps: [
        { title: 'Pick from the options', detail: 'A live calf by weight or calf meat by the kilo — set the quantity and your city in the order form.' },
        { title: 'Confirm on WhatsApp', detail: 'Your order summary arrives ready on WhatsApp, and we confirm availability and details with you.' },
        { title: 'Inspect & weigh', detail: 'For a live calf we arrange inspection and weighing before purchase, with all details agreed.' },
      ],
      farm: {
        kicker: 'Our farm',
        heading: 'We have a cattle & calf farm',
        description:
          'From farm to product: dairy cows for our boiled white cheese, and beef calves sold by weight and calf meat by the kilo — locally raised with daily care and feeding in Dura, Hebron.',
        steps: [
          { title: 'Dairy cows', detail: 'Fresh cow milk for Al-Hala boiled white cheese.' },
          { title: 'Beef calves', detail: 'Calves raised with us, offered live by weight or as meat by the kilo.' },
          { title: 'Care & feeding', detail: 'Daily attention to feeding and care within our local farm work.' },
        ],
        calvesLink: 'See the calf offers',
        orderLink: 'Order with options',
        mapLink: 'Company & farm location on the map — Dura, Hebron',
      },
    },
    recipesSection: {
      kicker: 'Recipes with Boiled White Cheese',
      heading: 'From kunafa trays to savory pastries',
      description:
        'General ideas for well-known dishes made with boiled white cheese, desalted by soaking to taste first.',
      items: [
        {
          title: 'Nabulsi Kunafa with Cheese',
          intro:
            'The most famous use for boiled white cheese, with a long stretch and a crisp golden crust.',
          steps: [
            'Desalt the cheese slices by soaking in fresh water, changing the water until the saltiness suits your taste, then drain well.',
            'Spread shredded kunafa dough rubbed with ghee in a tray and cover evenly with the cheese.',
            'Bake over low heat, rotating the tray, until the edges brown and the cheese melts.',
            'Flip onto a serving plate, pour hot syrup over it, and garnish with crushed pistachio.',
          ],
          tip: 'Draining the cheese well after soaking keeps the kunafa crisp and prevents liquid from separating.',
        },
        {
          title: 'Cheese Pastries & Flatbreads',
          intro:
            'A firm filling that slices and crumbles easily for fatayer, manakish, and savory pies.',
          steps: [
            'Grate or crumble the desalted, drained cheese and mix with parsley or mint to taste.',
            'Fill dough rounds and seal the edges well so the filling stays inside.',
            'Bake in a hot oven until the dough puffs and browns on top.',
            'Serve hot to enjoy the melted, stretchy cheese.',
          ],
          tip: 'A sprinkle of sesame or nigella seeds on top adds flavor and a nicer finish.',
        },
        {
          title: 'Qatayef & Fried Cheese Sweets',
          intro:
            'A balanced sweet-savory filling for qatayef and seasonal oriental desserts.',
          steps: [
            'Desalt the cheese by soaking, then drain and crumble it finely.',
            'Fill the qatayef discs and seal the edges firmly.',
            'Fry in hot oil until golden, or bake for a lighter option.',
            'Dip briefly in cold syrup and serve immediately.',
          ],
          tip: 'Sealing the edges well and draining the cheese prevent qatayef from opening while frying.',
        },
      ],
    },
    faqSection: {
      kicker: 'Frequently Asked Questions',
      heading: 'Everything to know before ordering',
      items: [
        {
          question: 'How should I store the boiled white cheese?',
          answer:
            'Store it away from sunlight and moisture, keeping the blocks submerged in their preserving brine until slicing or preparation. Shelf life is one full year from the production date.',
        },
        {
          question: 'How do I prepare the cheese for kunafa?',
          answer:
            'Slice and soak it in fresh water, changing the water to reach your preferred saltiness, then drain well before spreading over the kunafa for a firm stretch and balanced flavor.',
        },
        {
          question: 'What are the pack weights and fat content?',
          answer:
            'The commercial container is 20 kg net weight and 11 kg drained weight, with 24% fat content.',
        },
        {
          question: 'Do you deliver or distribute to my city?',
          answer:
            'We coordinate wholesale and distribution orders for shops and traders directly. Contact us on WhatsApp or by phone to check delivery availability and timing for your city.',
        },
        {
          question: 'What is the minimum wholesale order and pricing?',
          answer:
            'Quantities and prices vary by product and city. Contact us on WhatsApp and we will confirm the minimum, price, and delivery details before you confirm your order.',
        },
        {
          question: 'What is the cheese made from?',
          answer:
            "Fresh pasteurized cow's milk with water, salt, and rennet only, with no artificial substitutes.",
        },
      ],
    },
    earthZoom: {
      startJourney: 'Start Space-to-Factory Journey',
      skipIntro: 'Skip to Location',
      replayIntro: 'Replay Earth Space Zoom',
      earthTitle: 'Planet Earth from Outer Space',
      zoomMessage: 'Smooth descent from space to Palestine · Hebron · Dura — Al-Hala Agricultural Co.',
      factoryBadge: 'Main Production Plant & Facility',
    },
  },
};
