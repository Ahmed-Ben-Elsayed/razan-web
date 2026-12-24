import sharp from "sharp";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { APIError, buildConfig } from "payload";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { en } from "payload/i18n/en";
import { razanArabic } from "./payload/i18n/ar.js";
import { createSlug } from "./src/utils/createSlug.js";

const seoPageKeys = [
  { label: { ar: "الرئيسية", en: "Home" }, value: "home" },
  { label: { ar: "من نحن", en: "About" }, value: "about" },
  { label: { ar: "قائمة الخدمات", en: "Services listing" }, value: "services" },
  { label: { ar: "تفاصيل الخدمة", en: "Service details (fallback)" }, value: "serviceDetails" },
  { label: { ar: "الدول", en: "Countries" }, value: "countries" },
  { label: { ar: "التواصل", en: "Contact" }, value: "contact" },
  { label: { ar: "خدمة العملاء", en: "Customer service" }, value: "customerService" },
  { label: { ar: "الشكاوى والاقتراحات", en: "Feedback" }, value: "feedback" },
  { label: { ar: "التعليقات", en: "Reviews" }, value: "review" },
  { label: { ar: "الأسئلة الشائعة", en: "FAQ" }, value: "faq" },
  { label: { ar: "قائمة المقالات", en: "Blog listing" }, value: "blog" },
  { label: { ar: "تفاصيل المقال", en: "Article details (fallback)" }, value: "blogArticle" },
  { label: { ar: "الشروط والأحكام", en: "Terms" }, value: "terms" },
  { label: { ar: "سياسة الخصوصية", en: "Privacy policy" }, value: "privacyPolicy" },
];

const homeSectionOptions = [
  ["hero", "مقدمة الرئيسية / Home hero"],
  ["features", "مميزات الشركة / Company features"],
  ["solutions", "الحلول / Solutions"],
  ["stats", "الإحصائيات / Statistics"],
  ["countries", "الدول / Countries"],
  ["comments", "آراء العملاء / Customer reviews"],
  ["recruitmentBanner", "بانر التوظيف / Recruitment banner"],
  ["customers", "العملاء / Customers"],
  ["faq", "الأسئلة الشائعة / FAQ"],
  ["partners", "الشركاء / Partners"],
  ["blog", "المدونة / Blog"],
].map(([value, label]) => ({ value, label }));

const homeTextPlaceholders = {
  titleStart: {
    ar: "مثال: شركة رازان لاستقدام العمالة",
    en: "Example: Razan Recruitment Company",
  },
  titleAccent: {
    ar: "مثال: حلول موثوقة للأفراد والمنشآت",
    en: "Example: Trusted solutions for people and businesses",
  },
  title: { ar: "اكتب عنوان القسم", en: "Enter the section title" },
  description: {
    ar: "اكتب وصفًا مختصرًا وواضحًا للقسم.",
    en: "Write a short, clear description of this section.",
  },
  primaryCta: { ar: "مثال: اطلب خدمتك الآن", en: "Example: Request a service" },
  secondaryCta: { ar: "مثال: اعرف المزيد", en: "Example: Learn more" },
  galleryLabel: { ar: "صور من خدمات شركة رازان", en: "Razan service photos" },
  alt: { ar: "وصف مختصر لما يظهر في الصورة", en: "Briefly describe the image" },
  number: { ar: "مثال: ترخيص رقم 12345", en: "Example: License No. 12345" },
  cardCta: { ar: "مثال: اكتشف الحل", en: "Example: Explore solution" },
  sectionLabel: { ar: "إحصائيات شركة رازان", en: "Razan company statistics" },
  supportLabel: { ar: "مثال: دعم سريع", en: "Example: Fast support" },
  supportSuffix: { ar: "مثال: /7", en: "Example: /7" },
  supportDisplay: { ar: "مثال: 24/7", en: "Example: 24/7" },
  countriesLabel: { ar: "مثال: دولة موثوقة", en: "Example: trusted countries" },
  countriesPrefix: { ar: "مثال: +", en: "Example: +" },
  countriesSuffix: { ar: "مثال: دولة", en: "Example: countries" },
  countriesFormat: {
    ar: "مثال: + {count} دولة",
    en: "Example: + {count} countries",
  },
  licenseLabel: { ar: "مثال: مرخص وقانوني", en: "Example: Licensed and legal" },
  browse: { ar: "مثال: عرض التفاصيل", en: "Example: View details" },
  priceStartsFrom: { ar: "مثال: السعر يبدأ من", en: "Example: Starting from" },
  currency: { ar: "مثال: ريال", en: "Example: SAR" },
  chooseCountry: { ar: "مثال: اختر دولة لعرض تفاصيلها", en: "Example: Choose a country to view details" },
  jobsTitle: { ar: "مثال: الوظائف المتاحة", en: "Example: Available jobs" },
  galleryTitle: { ar: "مثال: معرض صور الدولة", en: "Example: Country photo gallery" },
  emptyState: { ar: "مثال: لا توجد بيانات متاحة حاليًا", en: "Example: No content is available yet" },
  addReview: { ar: "مثال: أضف تعليقك", en: "Example: Add a review" },
  cta: { ar: "مثال: تواصل معنا الآن", en: "Example: Contact us" },
  imageAlt: { ar: "وصف صورة فريق رازان", en: "Description of the Razan team image" },
  contact: { ar: "مثال: اتصل بنا", en: "Example: Contact us" },
  whatsapp: { ar: "مثال: تواصل عبر واتساب", en: "Example: Contact on WhatsApp" },
  ctaTitle: { ar: "مثال: هل تحتاج إلى مساعدة؟", en: "Example: Need help?" },
  ctaDescription: { ar: "اكتب وصفًا مختصرًا لدعوة التواصل.", en: "Briefly describe the contact prompt." },
  logosLabel: { ar: "شعارات شركاء رازان", en: "Razan partner logos" },
  browseMore: { ar: "مثال: تصفح المزيد", en: "Example: Browse more" },
  readMore: { ar: "مثال: اقرأ المقال", en: "Example: Read article" },
};

const homeTextLabelsEn = {
  titleStart: "First title line",
  titleAccent: "Highlighted title line",
  title: "Title",
  description: "Description",
  primaryCta: "Primary button text",
  secondaryCta: "Secondary button text",
  galleryLabel: "Gallery description",
  alt: "Image description",
  number: "License number",
  cardCta: "Card link text",
  sectionLabel: "Screen reader description",
  supportLabel: "Customer support description",
  supportSuffix: "Customer support suffix",
  supportDisplay: "Customer support value",
  countriesLabel: "Countries description",
  countriesPrefix: "Countries count prefix",
  countriesSuffix: "Countries count suffix",
  countriesFormat: "Countries count format",
  licenseLabel: "License description",
  browse: "Browse link text",
  priceStartsFrom: "Starting price label",
  currency: "Currency",
  chooseCountry: "Country selection message",
  jobsTitle: "Jobs title",
  galleryTitle: "Gallery title",
  emptyState: "Empty state message",
  addReview: "Add review link text",
  cta: "Call to action text",
  imageAlt: "Image description",
  contact: "Contact link text",
  whatsapp: "WhatsApp link text",
  ctaTitle: "Contact prompt title",
  ctaDescription: "Contact prompt description",
  ctaButton: "Contact button text",
  logosLabel: "Partner logos description",
  browseMore: "Browse more link text",
  readMore: "Read article link text",
  missionTitle: "Mission title",
  missionDescription: "Mission description",
  visionTitle: "Vision title",
  visionDescription: "Vision description",
  searchLabel: "Search label",
  searchPlaceholder: "Search placeholder",
};

const homeTextDescriptions = {
  countriesFormat: {
    ar: "استخدم {count} مكان رقم الدول؛ مثال: + {count} دولة.",
    en: "Use {count} where the country count should appear; e.g. + {count} countries.",
  },
};

const homeGroupLabelsEn = {
  license: "License card",
  quality: "Quality card",
  experience: "Experience card",
  "مقدمة من نحن": "About page introduction",
  "مقدمة صفحة الدول": "Countries page introduction",
  "مقدمة صفحة خدمة العملاء": "Customer service page introduction",
  "مقدمة صفحة الشكاوى والمقترحات": "Complaints and suggestions page introduction",
  "الرؤية والرسالة": "Vision and mission",
  "قسم فريق خدمة العملاء": "Customer service team section",
  "أسئلة الصفحة": "Page questions",
  "قسم المقالات": "Articles section",
  "بانر التواصل": "Contact banner",
  "محتوى قسم الدول": "Countries section content",
  customers: "Customers section",
  comments: "Customer reviews section",
  faq: "FAQ section",
  partners: "Partners section",
  blog: "Blog section",
  office: "Vision and mission section",
  features: "Features section",
  solutions: "Solutions section",
  "مقدمة الصفحة": "Page introduction",
  "قسم المميزات": "Features section",
  "الحلول": "Solutions",
  "الإحصائيات": "Statistics",
  "قسم الدول": "Countries section",
  "آراء العملاء": "Customer reviews",
  "بانر التوظيف": "Recruitment banner",
  "قسم العملاء": "Customers section",
  "قسم الأسئلة الشائعة": "FAQ section",
  "قسم الشركاء": "Partners section",
  "قسم المدونة": "Blog section",
  "بطاقة الترخيص": "License card",
  "بطاقة الجودة": "Quality card",
  "بطاقة الخبرة": "Experience card",
};

const homeFeatureCardLabels = {
  license: "بطاقة الترخيص",
  quality: "بطاقة الجودة",
  experience: "بطاقة الخبرة",
};

const homeLegacyTextFields = (name, { textarea = false } = {}) => [
  {
    name: `${name}Ar`,
    type: textarea ? "textarea" : "text",
    admin: { hidden: true },
  },
  {
    name: `${name}En`,
    type: textarea ? "textarea" : "text",
    admin: { hidden: true },
  },
];

const localizedHomeText = (name, label, { textarea = false, rows = 3 } = {}) => {
  const placeholders = homeTextPlaceholders[name] || {
    ar: "اكتب النص المناسب لهذا الحقل.",
    en: "Enter suitable text for this field.",
  };
  const fieldType = textarea ? "textarea" : "text";
  const fieldAdmin = (locale) => ({
    width: "50%",
    placeholder: placeholders[locale],
    ...(homeTextDescriptions[name]
      ? { description: homeTextDescriptions[name][locale] }
      : {}),
    ...(textarea ? { rows } : {}),
  });
  const validate =
    name === "countriesFormat"
      ? (value) =>
          !value ||
          value.includes("{count}") ||
          "Include {count} where the country total should appear."
      : undefined;

  return [
    ...homeLegacyTextFields(name, { textarea }),
    {
      name: `${name}Bilingual`,
      type: "group",
      label: {
        ar: label,
        en: homeTextLabelsEn[name] || "Homepage content",
      },
      fields: [
        {
          name: "ar",
          type: fieldType,
          label: {
            ar: `${label} بالعربية`,
            en: `${homeTextLabelsEn[name] || "Homepage content"} (Arabic)`,
          },
          ...(validate ? { validate } : {}),
          admin: fieldAdmin("ar"),
        },
        {
          name: "en",
          type: fieldType,
          label: {
            ar: `${label} بالإنجليزية`,
            en: `${homeTextLabelsEn[name] || "Homepage content"} (English)`,
          },
          ...(validate ? { validate } : {}),
          admin: fieldAdmin("en"),
        },
      ],
    },
  ];
};

const homeCopyGroup = (name, label, fields) => ({
  name,
  type: "group",
  label: {
    ar: label,
    en: homeGroupLabelsEn[label] || "Homepage content",
  },
  fields,
});

const createSeoFields = () => [
  {
    name: "titleAr",
    type: "text",
    label: { ar: "عنوان SEO بالعربية", en: "SEO title (Arabic)" },
    admin: {
      placeholder: {
        ar: "مثال: استقدام العمالة المنزلية في السعودية | شركة رازان",
        en: "Example: استقدام العمالة المنزلية في السعودية | شركة رازان",
      },
    },
  },
  {
    name: "titleEn",
    type: "text",
    label: { ar: "عنوان SEO بالإنجليزية", en: "SEO title (English)" },
    admin: {
      placeholder: {
        ar: "Example: Domestic Worker Recruitment in Saudi Arabia | Razan",
        en: "Example: Domestic Worker Recruitment in Saudi Arabia | Razan",
      },
    },
  },
  {
    name: "descriptionAr",
    type: "textarea",
    label: { ar: "وصف SEO بالعربية", en: "SEO description (Arabic)" },
    admin: {
      rows: 3,
      placeholder: {
        ar: "اكتب وصفًا واضحًا للصفحة في جملة أو جملتين (نحو 150 حرفًا).",
        en: "Write a clear one or two sentence summary of this page (about 150 characters).",
      },
    },
  },
  {
    name: "descriptionEn",
    type: "textarea",
    label: { ar: "وصف SEO بالإنجليزية", en: "SEO description (English)" },
    admin: {
      rows: 3,
      placeholder: {
        ar: "Write a clear one or two sentence summary of this page (about 150 characters).",
        en: "Write a clear one or two sentence summary of this page (about 150 characters).",
      },
    },
  },
  {
    name: "keywordsAr",
    type: "textarea",
    label: { ar: "الكلمات المفتاحية بالعربية", en: "Keywords (Arabic)" },
    admin: {
      rows: 2,
      placeholder: {
        ar: "الاستقدام، العمالة المنزلية، خدمات رازان",
        en: "Enter Arabic keywords separated by commas",
      },
    },
  },
  {
    name: "keywordsEn",
    type: "textarea",
    label: { ar: "الكلمات المفتاحية بالإنجليزية", en: "Keywords (English)" },
    admin: {
      rows: 2,
      placeholder: {
        ar: "Enter English keywords separated by commas",
        en: "recruitment, domestic workers, Razan services",
      },
    },
  },
  {
    name: "canonicalUrlAr",
    type: "text",
    label: { ar: "الرابط الأساسي بالعربية", en: "Canonical URL (Arabic)" },
    admin: {
      placeholder: {
        ar: "https://example.com/ar/about",
        en: "https://example.com/ar/about",
      },
    },
  },
  {
    name: "canonicalUrlEn",
    type: "text",
    label: { ar: "الرابط الأساسي بالإنجليزية", en: "Canonical URL (English)" },
    admin: {
      placeholder: {
        ar: "https://example.com/en/about",
        en: "https://example.com/en/about",
      },
    },
  },
  {
    name: "ogImage",
    type: "upload",
    relationTo: "media",
    label: { ar: "صورة المشاركة", en: "Social sharing image" },
    filterOptions: { mimeType: { contains: "image/" } },
  },
  {
    name: "schemaMarkupAr",
    type: "textarea",
    label: { ar: "Schema بالعربية (JSON)", en: "Schema (Arabic, JSON)" },
    admin: {
      rows: 5,
      placeholder: {
        ar: '{"@context":"https://schema.org","@type":"WebPage","name":"اسم الصفحة"}',
        en: '{"@context":"https://schema.org","@type":"WebPage","name":"اسم الصفحة"}',
      },
    },
    validate: (value) => {
      if (!value) return true;
      try {
        JSON.parse(value);
        return true;
      } catch {
        return "Enter valid JSON.";
      }
    },
  },
  {
    name: "schemaMarkupEn",
    type: "textarea",
    label: { ar: "Schema بالإنجليزية (JSON)", en: "Schema (English, JSON)" },
    admin: {
      rows: 5,
      placeholder: {
        ar: '{"@context":"https://schema.org","@type":"WebPage","name":"Page name"}',
        en: '{"@context":"https://schema.org","@type":"WebPage","name":"Page name"}',
      },
    },
    validate: (value) => {
      if (!value) return true;
      try {
        JSON.parse(value);
        return true;
      } catch {
        return "Enter valid JSON.";
      }
    },
  },
  {
    name: "indexable",
    type: "select",
    label: { ar: "فهرسة الصفحة", en: "Page indexing" },
    options: [
      { label: { ar: "استخدم إعداد الموقع", en: "Use site setting" }, value: "inherit" },
      { label: { ar: "السماح بالفهرسة", en: "Allow indexing" }, value: "index" },
      { label: { ar: "منع الفهرسة", en: "Prevent indexing" }, value: "noindex" },
    ],
  },
];

export default buildConfig({
  i18n: {
    fallbackLanguage: "ar",
    supportedLanguages: {
      ar: razanArabic,
      en,
    },
  },

  editor: lexicalEditor(),

  collections: [
    {
      slug: "media",
      upload: true,
      labels: {
        singular: { ar: "وسيط", en: "Media" },
        plural: { ar: "الوسائط", en: "Media" },
      },
      fields: [],
      access: {
        read: () => true,
        create: ({ req }) => ["admin", "editor"].includes(req.user?.role),
      },
    },
    {
      slug: "partners",
      labels: {
        singular: { ar: "شريك", en: "Partner" },
        plural: { ar: "الشركاء", en: "Partners" },
      },
      admin: {
        useAsTitle: "nameAr",
        listSearchableFields: ["nameAr", "nameEn"],
        defaultColumns: ["nameAr", "nameEn", "isPublished", "createdAt"],
      },
      access: {
        read: ({ req }) =>
          ["admin", "editor"].includes(req.user?.role)
            ? true
            : { isPublished: { equals: true } },
        create: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        update: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        delete: ({ req }) => req.user?.role === "admin",
      },

      fields: [
        {
          name: "nameAr",
          type: "text",
          label: { ar: "الاسم بالعربية", en: "Name (Arabic)" },
          admin: {
            placeholder: {
              ar: "اكتب اسم الشريك بالعربية",
              en: "Enter the partner name in Arabic",
            },
          },
          required: true,
        },
        {
          name: "nameEn",
          type: "text",
          label: { ar: "الاسم بالإنجليزية", en: "Name (English)" },
          admin: {
            placeholder: {
              ar: "اكتب اسم الشريك بالإنجليزية",
              en: "Enter the partner name in English",
            },
          },
          required: true,
        },
        {
          name: "logo",
          type: "upload",
          relationTo: "media",
          label: { ar: "الشعار", en: "Logo" },
          admin: {
            allowCreate: true,
          },
          required: true,
        },
        {
          name: "websiteUrl",
          type: "text",
          label: { ar: "رابط الموقع الإلكتروني", en: "Website URL" },
          admin: {
            placeholder: {
              ar: "مثال: https://example.com",
              en: "Example: https://example.com",
            },
          },
        },
        {
          name: "isPublished",
          type: "checkbox",
          label: { ar: "منشور", en: "Published" },
          defaultValue: true,
        },
      ],
    },
    {
      slug: "solutions",
      labels: {
        singular: { ar: "حل", en: "Solution" },
        plural: { ar: "الحلول", en: "Solutions" },
      },
      admin: {
        hidden: true,
        useAsTitle: "titleAr",
        listSearchableFields: ["titleAr", "titleEn"],
        defaultColumns: ["titleAr", "titleEn", "icon", "order", "isPublished"],
        defaultSort: "order",
      },
      access: {
        read: () => true,
        create: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        update: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        delete: ({ req }) => req.user?.role === "admin",
      },
      fields: [
        { name: "titleAr", type: "text", required: true, label: { ar: "العنوان بالعربية", en: "Title (Arabic)" } },
        { name: "titleEn", type: "text", required: true, label: { ar: "العنوان بالإنجليزية", en: "Title (English)" } },
        { name: "descriptionAr", type: "textarea", required: true, label: { ar: "الوصف بالعربية", en: "Description (Arabic)" } },
        { name: "descriptionEn", type: "textarea", required: true, label: { ar: "الوصف بالإنجليزية", en: "Description (English)" } },
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          label: { ar: "صورة الحل", en: "Solution image" },
          admin: { allowCreate: true },
          filterOptions: { mimeType: { contains: "image/" } },
        },
        { name: "imageUrl", type: "text", label: { ar: "مسار الصورة الاحتياطي", en: "Fallback image path" } },
        {
          name: "icon",
          type: "select",
          required: true,
          defaultValue: "house",
          label: { ar: "الأيقونة", en: "Icon" },
          options: [
            { label: { ar: "منزل", en: "Home" }, value: "house" },
            { label: { ar: "رعاية", en: "Care" }, value: "heart" },
            { label: { ar: "أدوات", en: "Tools" }, value: "wrench" },
            { label: { ar: "قيادة", en: "Driving" }, value: "key" },
          ],
        },
        { name: "href", type: "text", defaultValue: "/contact", label: { ar: "رابط زر الاستفسار", en: "Inquiry link" } },
        { name: "order", type: "number", defaultValue: 0, label: { ar: "ترتيب العرض", en: "Display order" } },
        { name: "isPublished", type: "checkbox", defaultValue: true, label: { ar: "منشور", en: "Published" } },
      ],
    },
    {
      slug: "services",
      labels: {
        singular: { ar: "خدمة", en: "Service" },
        plural: { ar: "الخدمات", en: "Services" },
      },
      admin: {
        useAsTitle: "titleAr",
        listSearchableFields: ["titleAr", "titleEn", "slug"],
        defaultColumns: [
          "titleAr",
          "titleEn",
          "slug",
          "order",
          "includeCandidates",
          "showCountries",
          "showInNavbar",
          "isPublished",
          "showInFooter",
        ],
        defaultSort: "order",
      },
      access: {
        read: () => true,
        create: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        update: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        delete: ({ req }) => req.user?.role === "admin",
      },
      fields: [
        {
          name: "titleAr",
          type: "text",
          required: true,
          localized: true,
          label: { ar: "العنوان بالعربية", en: "Arabic title" },
          admin: {
            placeholder: {
              ar: "مثال: العمالة المنزلية",
              en: "Example: Domestic workers",
            },
          },
        },
        {
          name: "titleEn",
          type: "text",
          required: true,
          localized: true,
          label: { ar: "العنوان بالإنجليزية", en: "English title" },
          admin: {
            placeholder: {
              ar: "Example: Domestic workers",
              en: "Example: Domestic workers",
            },
          },
        },
        {
          name: "slug",
          type: "text",
          required: true,
          unique: true,
          label: { ar: "رابط الخدمة", en: "Service slug" },
          admin: { hidden: true },
        },
        {
          name: "descriptionAr",
          type: "textarea",
          required: true,
          localized: true,
          label: { ar: "الوصف بالعربية", en: "Arabic description" },
          admin: {
            placeholder: {
              ar: "اكتب وصفًا مختصرًا للخدمة بالعربية",
              en: "Write a short Arabic service description",
            },
            rows: 4,
          },
        },
        {
          name: "descriptionEn",
          type: "textarea",
          required: true,
          localized: true,
          label: { ar: "الوصف بالإنجليزية", en: "English description" },
          admin: {
            placeholder: {
              ar: "Write a short English service description",
              en: "Write a short English service description",
            },
            rows: 4,
          },
        },
        {
          name: "features",
          type: "array",
          maxRows: 20,
          label: { ar: "المميزات", en: "Features" },
          labels: {
            singular: { ar: "ميزة", en: "Feature" },
            plural: { ar: "المميزات", en: "Features" },
          },
          fields: [
            {
              name: "textAr",
              type: "text",
              required: true,
              localized: true,
              label: { ar: "الميزة بالعربية", en: "Feature (Arabic)" },
              admin: {
                placeholder: {
                  ar: "مثال: كوادر مدربة بعناية",
                  en: "Example: Carefully trained staff",
                },
              },
            },
            {
              name: "textEn",
              type: "text",
              required: true,
              localized: true,
              label: { ar: "الميزة بالإنجليزية", en: "Feature (English)" },
              admin: {
                placeholder: {
                  ar: "Example: Carefully trained staff",
                  en: "Example: Carefully trained staff",
                },
              },
            },
          ],
        },
        {
          name: "heroImage",
          type: "upload",
          relationTo: "media",
          required: true,
          filterOptions: {
            mimeType: { contains: "image/" },
          },
          label: { ar: "صورة البانر الرئيسية", en: "Hero banner image" },
          admin: {
            description: {
              ar: "ارفع صورة البانر التي ستظهر أعلى صفحة الخدمة.",
              en: "Upload the banner image shown at the top of the service page.",
            },
          },
        },
        {
          name: "heroTitleAr",
          type: "text",
          localized: true,
          label: { ar: "عنوان البانر بالعربية", en: "Hero title (Arabic)" },
          admin: {
            placeholder: {
              ar: "اكتب عنوان البانر بالعربية",
              en: "Enter the Arabic hero title",
            },
          },
        },
        {
          name: "heroTitleEn",
          type: "text",
          localized: true,
          label: { ar: "عنوان البانر بالإنجليزية", en: "Hero title (English)" },
          admin: {
            placeholder: {
              ar: "Enter the English hero title",
              en: "Enter the English hero title",
            },
          },
        },
        {
          name: "heroDescriptionAr",
          type: "textarea",
          localized: true,
          label: { ar: "وصف البانر بالعربية", en: "Hero description (Arabic)" },
          admin: {
            placeholder: {
              ar: "اكتب وصف البانر بالعربية",
              en: "Enter the Arabic hero description",
            },
            rows: 4,
          },
        },
        {
          name: "heroDescriptionEn",
          type: "textarea",
          localized: true,
          label: { ar: "وصف البانر بالإنجليزية", en: "Hero description (English)" },
          admin: {
            placeholder: {
              ar: "Enter the English hero description",
              en: "Enter the English hero description",
            },
            rows: 4,
          },
        },
        {
          name: "gallery",
          type: "array",
          minRows: 1,
          maxRows: 4,
          label: { ar: "معرض الصور", en: "Image gallery" },
          labels: {
            singular: { ar: "صورة", en: "Image" },
            plural: { ar: "معرض الصور", en: "Image gallery" },
          },
          fields: [
            {
              name: "image",
              type: "upload",
              relationTo: "media",
              required: true,
              filterOptions: {
                mimeType: { contains: "image/" },
              },
              label: { ar: "الصورة", en: "Image" },
              admin: {
                description: {
                  ar: "اختر صورة واحدة من معرض الخدمة.",
                  en: "Choose an image for the service gallery.",
                },
              },
            },
            {
              name: "altAr",
              type: "text",
              localized: true,
              label: { ar: "النص البديل بالعربية", en: "Alt text (Arabic)" },
              admin: {
                placeholder: {
                  ar: "وصف الصورة لقارئات الشاشة",
                  en: "Describe the image for screen readers",
                },
              },
            },
            {
              name: "altEn",
              type: "text",
              localized: true,
              label: { ar: "النص البديل بالإنجليزية", en: "Alt text (English)" },
              admin: {
                placeholder: {
                  ar: "Describe the image for screen readers",
                  en: "Describe the image for screen readers",
                },
              },
            },
          ],
        },
        {
          name: "layout",
          type: "select",
          required: true,
          defaultValue: "four-image",
          label: { ar: "شكل معرض الصور", en: "Gallery layout" },
          options: [
            { label: { ar: "أربع صور", en: "Four images" }, value: "four-image" },
            { label: { ar: "ثلاث صور - اليسار", en: "Three images - left" }, value: "three-image-left-stack" },
            { label: { ar: "ثلاث صور - اليمين", en: "Three images - right" }, value: "three-image-right-stack" },
          ],
        },
        {
          name: "order",
          type: "number",
          defaultValue: 0,
          label: { ar: "ترتيب العرض", en: "Display order" },
        },
        {
          name: "includeCandidates",
          type: "checkbox",
          defaultValue: true,
          label: { ar: "يضم مرشحين", en: "Includes candidates" },
          admin: {
            description: {
              ar: "فعّل هذا الخيار لعرض المرشحين المرتبطين بالخدمة.",
              en: "Enable to show candidates associated with this service.",
            },
          },
        },
        {
          name: "showCountries",
          type: "checkbox",
          defaultValue: false,
          label: { ar: "عرض قوالب الدول", en: "Show country templates" },
          admin: {
            description: {
              ar: "يعرض قوالب الدول داخل صفحة هذه الخدمة بدلًا من قائمة المرشحين.",
              en: "Show country templates on this service page instead of candidate listings.",
            },
          },
        },
        {
          name: "showInNavbar",
          type: "checkbox",
          defaultValue: false,
          label: { ar: "عرض في القائمة الرئيسية", en: "Show in navbar" },
        },
        {
          name: "isPublished",
          type: "checkbox",
          defaultValue: true,
          label: { ar: "منشورة", en: "Published" },
        },
        {
          name: "showInFooter",
          type: "checkbox",
          defaultValue: false,
          label: { ar: "عرض في الفوتر", en: "Show in footer" },
        },
        {
          name: "seo",
          type: "group",
          label: { ar: "إعدادات SEO للخدمة", en: "Service SEO settings" },
          fields: createSeoFields(),
        },
      ],
      hooks: {
        beforeDelete: [
          async ({ id, req }) => {
            const { totalDocs } = await req.payload.count({
              collection: "candidates",
              where: { service: { equals: id } },
              overrideAccess: true,
              req,
            });
            if (totalDocs > 0) {
              throw new APIError(
                `الخدمة مرتبطة بـ ${totalDocs} من المرشحين. انقل المرشحين إلى خدمة أخرى قبل حذفها. / This service has ${totalDocs} linked candidates. Reassign them before deleting it.`,
                409,
                undefined,
                true,
              );
            }
          },
        ],
        beforeValidate: [
          ({ data, originalDoc }) => {
            if (!data) return data;

            const titleEn = data.titleEn ?? originalDoc?.titleEn;
            if (typeof titleEn === "string" && titleEn.trim()) {
              data.slug = createSlug(titleEn);
            }

            return data;
          },
        ],
        beforeChange: [
          ({ data }) => {
            if (typeof data?.slug === "string") {
              data.slug = data.slug
                .toLowerCase()
                .trim()
                .replace(/\s+/g, "-")
                .replace(/[^a-z0-9-]/g, "");
            }
            return data;
          },
        ],
      },
    },
    {
      slug: "users",
      auth: true,
      labels: {
        singular: { ar: "مستخدم", en: "User" },
        plural: { ar: "المستخدمون", en: "Users" },
      },
      admin: {
        useAsTitle: "email",
        listSearchableFields: ["email", "name", "phone"],
        defaultColumns: ["email", "name", "phone", "role", "createdAt"],
      },

      fields: [
        {
          name: "name",
          type: "text",
          label: { ar: "الاسم", en: "Name" },
          admin: {
            placeholder: {
              ar: "اكتب اسم المستخدم",
              en: "Enter the user's name",
            },
          },
          required: true,
        },
        {
          name: "avatar",
          type: "upload",
          relationTo: "media",
          label: { ar: "صورة الحساب", en: "Profile picture" },
          admin: {
            allowCreate: true,
          },
        },
        {
          name: "phone",
          type: "text",
          label: { ar: "رقم الهاتف", en: "Phone" },
          admin: {
            placeholder: {
              ar: "أدخل رقم الهاتف مع رمز الدولة",
              en: "Enter phone number with country code",
            },
            rtl: false,
          },
          required: true,
        },
        {
          name: "role",
          type: "select",
          label: { ar: "الصلاحية", en: "Role" },
          admin: {
            placeholder: {
              ar: "اختر الصلاحية",
              en: "Select a role",
            },
          },
          required: true,
          defaultValue: "editor",
          saveToJWT: true,
          options: [
            {
              label: { ar: "مدير", en: "Admin" },
              value: "admin",
            },
            {
              label: { ar: "محرر", en: "Editor" },
              value: "editor",
            },
          ],
          access: {
            update: ({ req }) => req.user?.role === "admin",
          },
        },
      ],
      access: {
        read: ({ req, id }) =>
          req.user?.role === "admin" || (Boolean(id) && req.user?.id === id),
        create: ({ req }) => req.user?.role === "admin",
        update: ({ req, id }) =>
          req.user?.role === "admin" || (Boolean(id) && req.user?.id === id),
        delete: ({ req }) => req.user?.role === "admin",
      },
    },
    {
      slug: "comments",
      labels: {
        singular: { ar: "تعليق", en: "Comment" },
        plural: { ar: "التعليقات", en: "Comments" },
      },
      upload: {
        filesRequiredOnCreate: false,

        mimeTypes: ["image/jpeg", "image/png", "image/webp"],
      },
      admin: {
        useAsTitle: "name",
        defaultColumns: [
          "name",
          "job",
          "comment",
          "isPublished",
          "showInHome",
          "createdAt",
        ],
      },
      fields: [
        {
          name: "name",
          type: "text",
          label: { ar: "الاسم", en: "Name" },
          admin: {
            placeholder: {
              ar: "اكتب اسم صاحب التعليق",
              en: "Enter the reviewer's name",
            },
          },
          required: true,
          localized: true,
        },
        {
          name: "job",
          type: "text",
          label: { ar: "المهنة", en: "Job" },
          admin: {
            placeholder: {
              ar: "اكتب المهنة",
              en: "Enter the job title",
            },
          },
          required: true,
          localized: true,
        },
        {
          name: "comment",
          type: "textarea",
          label: { ar: "التعليق", en: "Comment" },
          admin: {
            placeholder: {
              ar: "اكتب التعليق هنا",
              en: "Enter the review here",
            },
          },
          required: true,
          localized: true,
        },
        {
          name: "isPublished",
          type: "checkbox",
          label: { ar: "منشور", en: "Published" },
          defaultValue: false,
          localized: true,
        },
        {
          name: "showInHome",
          type: "checkbox",
          label: { ar: "عرض في الرئيسية", en: "Show on homepage" },
          defaultValue: false,
        },
      ],
      access: {
        read: ({ req }) =>
          ["admin", "editor"].includes(req.user?.role)
            ? true
            : { isPublished: { equals: true } },
        create: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        update: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        delete: ({ req }) => req.user?.role === "admin",
      },
    },
    {
      slug: "contact-messages",
      labels: {
        singular: { ar: "رسالة واردة", en: "Incoming message" },
        plural: { ar: "الرسائل الواردة", en: "Incoming messages" },
      },
      admin: {
        useAsTitle: "name",
        defaultColumns: ["name", "email", "phone", "service", "status", "createdAt"],
        defaultSort: "-createdAt",
      },
      access: {
        read: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        create: () => false,
        update: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        delete: ({ req }) => req.user?.role === "admin",
      },
      fields: [
        {
          name: "name",
          type: "text",
          required: true,
          maxLength: 120,
          label: { ar: "الاسم", en: "Name" },
        },
        {
          name: "email",
          type: "email",
          required: true,
          label: { ar: "البريد الإلكتروني", en: "Email" },
        },
        {
          name: "phone",
          type: "text",
          required: true,
          maxLength: 32,
          label: { ar: "رقم الهاتف", en: "Phone number" },
        },
        {
          name: "service",
          type: "text",
          maxLength: 120,
          label: { ar: "نوع الخدمة", en: "Service type" },
        },
        {
          name: "message",
          type: "textarea",
          required: true,
          maxLength: 5000,
          label: { ar: "تفاصيل الرسالة", en: "Message details" },
        },
        {
          name: "status",
          type: "select",
          required: true,
          defaultValue: "new",
          options: [
            { label: { ar: "جديدة", en: "New" }, value: "new" },
            { label: { ar: "قيد المتابعة", en: "In progress" }, value: "in-progress" },
            { label: { ar: "مغلقة", en: "Closed" }, value: "closed" },
          ],
          label: { ar: "حالة الرسالة", en: "Message status" },
        },
      ],
    },
    {
      slug: "complaints",
      labels: {
        singular: { ar: "شكوى أو ملاحظة", en: "Complaint or feedback" },
        plural: { ar: "الشكاوى والملاحظات", en: "Complaints and feedback" },
      },
      admin: {
        useAsTitle: "name",
        defaultColumns: ["name", "email", "phone", "feedbackType", "status", "createdAt"],
        defaultSort: "-createdAt",
      },
      access: {
        read: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        create: () => false,
        update: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        delete: ({ req }) => req.user?.role === "admin",
      },
      fields: [
        {
          name: "name",
          type: "text",
          required: true,
          maxLength: 120,
          label: { ar: "الاسم", en: "Name" },
        },
        {
          name: "email",
          type: "email",
          required: true,
          label: { ar: "البريد الإلكتروني", en: "Email" },
        },
        {
          name: "phone",
          type: "text",
          required: true,
          maxLength: 32,
          label: { ar: "رقم الهاتف", en: "Phone number" },
        },
        {
          name: "feedbackType",
          type: "text",
          required: true,
          maxLength: 120,
          label: { ar: "نوع الشكوى أو الملاحظة", en: "Complaint or feedback type" },
        },
        {
          name: "message",
          type: "textarea",
          required: true,
          maxLength: 5000,
          label: { ar: "تفاصيل الشكوى أو الملاحظة", en: "Complaint or feedback details" },
        },
        {
          name: "status",
          type: "select",
          required: true,
          defaultValue: "new",
          options: [
            { label: { ar: "جديدة", en: "New" }, value: "new" },
            { label: { ar: "قيد المتابعة", en: "In progress" }, value: "in-progress" },
            { label: { ar: "مغلقة", en: "Closed" }, value: "closed" },
          ],
          label: { ar: "حالة الشكوى", en: "Complaint status" },
        },
      ],
    },
    {
      slug: "customers",
      labels: {
        singular: { ar: "خدمة العملاء", en: "Employee" },
        plural: { ar: "خدمة العملاء", en: "Employees" },
      },
      admin: {
        useAsTitle: "nameAr",
        defaultColumns: [
          "nameAr",
          "nameEn",
          "jobAr",
          "jobEn",
          "whatsApp",
          "phone",
          "showInHome",
          "isActive",
        ],
      },
      fields: [
        {
          name: "nameAr",
          type: "text",
          label: { ar: "الاسم بالعربية", en: "Name (Arabic)" },
          admin: {
            placeholder: {
              ar: "اكتب الاسم بالعربية",
              en: "Enter the name in Arabic",
            },
          },
          required: true,
        },
        {
          name: "nameEn",
          type: "text",
          label: { ar: "الاسم بالإنجليزية", en: "Name (English)" },
          admin: {
            placeholder: {
              ar: "اكتب الاسم بالإنجليزية",
              en: "Enter the name in English",
            },
          },
          required: true,
        },
        {
          name: "jobAr",
          type: "text",
          label: { ar: "الوظيفة بالعربية", en: "Job (Arabic)" },
          admin: {
            placeholder: {
              ar: "اكتب الوظيفة بالعربية",
              en: "Enter the job title in Arabic",
            },
          },
          required: true,
        },
        {
          name: "jobEn",
          type: "text",
          label: { ar: "الوظيفة بالإنجليزية", en: "Job (English)" },
          admin: {
            placeholder: {
              ar: "اكتب الوظيفة بالإنجليزية",
              en: "Enter the job title in English",
            },
          },
          required: true,
        },
        {
          name: "descAr",
          type: "textarea",
          label: { ar: "الوصف بالعربية", en: "Description (Arabic)" },
          admin: {
            placeholder: {
              ar: "اكتب وصف الموظف بالعربية",
              en: "Enter the employee description in Arabic",
            },
          },
          required: true,
        },
        {
          name: "descEn",
          type: "textarea",
          label: { ar: "الوصف بالإنجليزية", en: "Description (English)" },
          admin: {
            placeholder: {
              ar: "اكتب وصف الموظف بالإنجليزية",
              en: "Enter the employee description in English",
            },
          },
          required: true,
        },
        {
          name: "whatsApp",
          type: "text",
          required: true,
          label: {
            ar: "رقم واتساب (مع رمز الدولة)",
            en: "WhatsApp (with country code)",
          },
          admin: {
            placeholder: "+9665XXXXXXXX",
            rtl: false,
          },
        },
        {
          name: "phone",
          type: "text",
          required: true,
          label: {
            ar: "رقم الهاتف (مع رمز الدولة)",
            en: "Phone (with country code)",
          },
          admin: {
            placeholder: "+9665XXXXXXXX",
            rtl: false,
          },
        },
        {
          name: "isActive",
          type: "checkbox",
          label: { ar: "نشط", en: "Active" },
          defaultValue: true,
        },
        {
          name: "showInHome",
          type: "checkbox",
          label: { ar: "عرض في الرئيسية", en: "Show on homepage" },
          defaultValue: false,
        },
      ],
      access: {
        read: ({ req }) =>
          ["admin", "editor"].includes(req.user?.role)
            ? true
            : { isActive: { equals: true } },
        create: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        update: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        delete: ({ req }) => req.user?.role === "admin",
      },
    },
    {
      slug: "faqCategory",
      labels: {
        singular: { ar: "تصنيف سؤال شائع", en: "FAQ Category" },
        plural: { ar: "تصنيفات الأسئلة الشائعة", en: "FAQ Categories" },
      },
      admin: {
        useAsTitle: "titleAr",  

      },
      fields: [
        {
          name: "titleAr",
          type: "text",
          required: true,
          label: { ar: "العنوان بالعربية", en: "Title (Arabic)" },
          admin: {
            placeholder: {
              ar: "اكتب عنوان التصنيف بالعربية",
              en: "Enter the category title in Arabic",
            },
          },
        },
        {
          name: "titleEn",
          type: "text",
          required: true,
          label: { ar: "العنوان بالإنجليزية", en: "Title (English)" },
          admin: {
            placeholder: {
              ar: "اكتب عنوان التصنيف بالإنجليزية",
              en: "Enter the category title in English",
            },
          },
        },
      ],
    },
    {
      slug: "faq",
      labels: {
        singular: { ar: "سؤال شائع", en: "FAQ" },
        plural: { ar: "الأسئلة الشائعة", en: "FAQs" },
      },
      admin: {
        useAsTitle: "QAR",
        defaultColumns: ["QAR", "QEN", "category", "isPublished", "isActive", "showInHome"],
      },
      fields: [
        {
          name: "category",
          type: "relationship",
          relationTo: "faqCategory",
          required: true,
          label: { ar: "التصنيف", en: "Category" },
          localized:true
        },
        {
          name: "QAR",
          type: "text",
          required: true,
          label: { ar: "السؤال بالعربية", en: "Question (Arabic)" },
          admin: {
            placeholder: {
              ar: "اكتب السؤال بالعربية",
              en: "Enter the question in Arabic",
            },
          },
        },
        {
          name: "QEN",
          type: "text",
          required: true,
          label: { ar: "السؤال بالإنجليزية", en: "Question (English)" },
          admin: {
            placeholder: {
              ar: "اكتب السؤال بالإنجليزية",
              en: "Enter the question in English",
            },
          },
        },
        {
          name: "AnswerAr",
          type: "textarea",
          required: true,
          label: { ar: "الإجابة بالعربية", en: "Answer (Arabic)" },
          admin: {
            placeholder: {
              ar: "اكتب الإجابة بالعربية",
              en: "Enter the answer in Arabic",
            },
          },
        },
        {
          name: "AnswerEn",
          type: "textarea",
          required: true,
          label: { ar: "الإجابة بالإنجليزية", en: "Answer (English)" },
          admin: {
            placeholder: {
              ar: "اكتب الإجابة بالإنجليزية",
              en: "Enter the answer in English",
            },
          },
        },
        {
          name: "isPublished",
          type: "checkbox",
          label: { ar: "منشور", en: "Published" },
          defaultValue: false,
          localized: true,
        },
        {
          name: "isActive",
          type: "checkbox",
          label: { ar: "نشط", en: "Active" },
          defaultValue: true,
        },
        {
          name: "showInHome",
          type: "checkbox",
          label: { ar: "عرض في الصفحة الرئيسية", en: "Show on homepage" },
          defaultValue: false,
          localized: true,
        },
      ],
    },
    {
      slug: "countries",
      labels: {
        singular: { ar: "دولة", en: "Country" },
        plural: { ar: "الدول", en: "Countries" },
      },
      admin: {
        useAsTitle: "nameAr",
        listSearchableFields: ["nameAr", "nameEn", "TagAr", "TagEn", "titleAr", "titleEn"],
        defaultColumns: ["nameAr", "nameEn", "recruitmentPrice", "flag", "map", "showInHome", "showInNavbar", "showInFooter"],
      },
      access: {
        read: () => true,
        create: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        update: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        delete: ({ req }) => req.user?.role === "admin",
      },
      fields: [
        {
          name: "nameAr",
          type: "text",
          label: { ar: "اسم الدولة بالعربية", en: "Country name (Arabic)" },
          admin: {
            placeholder: {
              ar: "مثال: مصر",
              en: "Example: Egypt",
            },
          },
          required: true,
          localized: true,
        },
        {
          name: "nameEn",
          type: "text",
          label: { ar: "اسم الدولة بالإنجليزية", en: "Country name (English)" },
          admin: {
            placeholder: {
              ar: "مثال: Egypt",
              en: "Example: Egypt",
            },
          },
          required: true,
          localized: true,
        },
        {
          name: "TagAr",
          type: "text",
          label: { ar: "وصف العمالة المتاحة بالعربية", en: "Available workforce description (Arabic)" },
          admin: {
            placeholder: {
              ar: "مثال: فنيون ومهنيون",
              en: "Example: فنيون ومهنيون",
            },
          },
          required: true,
          localized: true,
        },
        {
          name: "TagEn",
          type: "text",
          label: { ar: "وصف العمالة المتاحة بالإنجليزية", en: "Available workforce description (English)" },
          admin: {
            placeholder: {
              ar: "Example: Skilled and technical workers",
              en: "Example: Skilled and technical workers",
            },
          },
          required: true,
          localized: true,
        },
        {
          name: "recruitmentPrice",
          type: "number",
          min: 0,
          label: { ar: "سعر الاستقدام يبدأ من (ريال)", en: "Recruitment price starts from (SAR)" },
          admin: {
            placeholder: {
              ar: "مثال: 14999",
              en: "Example: 14999",
            },
          },
        },
        {
          name: "flag",
          type: "upload",
          relationTo: "media",
          label: { ar: "علم الدولة", en: "Country flag" },
          admin: {
            allowCreate: true,
            description: {
              ar: "ارفع علم الدولة بصيغة صورة، ويفضل SVG.",
              en: "Upload the country flag as an image. SVG is preferred.",
            },
          },
          filterOptions: {
            mimeType: { contains: "image/" },
          },
          displayPreview: true,
          required: true,
        },
        {
          name: "map",
          type: "upload",
          relationTo: "media",
          label: { ar: "خريطة الدولة", en: "Country map" },
          admin: {
            allowCreate: true,
            description: {
              ar: "ارفع خريطة الدولة بصيغة صورة، ويفضل SVG.",
              en: "Upload the country map as an image. SVG is preferred.",
            },
          },
          filterOptions: {
            mimeType: { contains: "image/" },
          },
          displayPreview: true,
          required: true,
        },
        {
          name: "showInHome",
          type: "checkbox",
          label: { ar: "عرض في الصفحة الرئيسية", en: "Show on homepage" },
          defaultValue: true,
        },
        {
          name: "showInNavbar",
          type: "checkbox",
          label: { ar: "عرض في القائمة الرئيسية", en: "Show in navbar" },
          defaultValue: false,
        },
        {
          name: "showInFooter",
          type: "checkbox",
          label: { ar: "عرض في الفوتر", en: "Show in footer" },
          defaultValue: false,
        },
        {
          name: "isActive",
          type: "checkbox",
          label: { ar: "نشط", en: "is Active" },
          defaultValue: true,
        },
        {
          name: "titleAr",
          type: "text",
          label: { ar: "عنوان قسم الدولة بالعربية", en: "Country section title (Arabic)" },
          admin: {
            placeholder: {
              ar: "مثال: فرص العمل في مصر",
              en: "مثال: فرص العمل في مصر",
            },
          },
          required: true,
          localized: true,
        },
        {
          name: "titleEn",
          type: "text",
          label: { ar: "عنوان قسم الدولة بالإنجليزية", en: "Country section title (English)" },
          admin: {
            placeholder: {
              ar: "Example: Work opportunities in Egypt",
              en: "Example: Work opportunities in Egypt",
            },
          },
          required: true,
          localized: true,
        },
        {
          name: "descAr",
          type: "textarea",
          label: { ar: "وصف الدولة بالعربية", en: "Country description (Arabic)" },
          admin: {
            placeholder: {
              ar: "اكتب وصفًا مختصرًا عن فرص العمل والعمالة في الدولة",
              en: "اكتب وصفًا مختصرًا عن فرص العمل والعمالة في الدولة",
            },
            rows: 5,
          },
          required: true,
          localized: true,
        },
        {
          name: "descEn",
          type: "textarea",
          label: { ar: "وصف الدولة بالإنجليزية", en: "Country description (English)" },
          admin: {
            placeholder: {
              ar: "Write a short description of the work and workforce opportunities",
              en: "Write a short description of the work and workforce opportunities",
            },
            rows: 5,
          },
          required: true,
          localized: true,
        },
        {
          name: "jobs",
          type: "array",
          label: { ar: "الوظائف المتاحة", en: "Available jobs" },
          labels: {
            singular: { ar: "وظيفة", en: "Job" },
            plural: { ar: "وظائف", en: "Jobs" },
          },
          fields: [
            {
              name: "titleAr",
              type: "text",
              label: { ar: "اسم الوظيفة بالعربية", en: "Job title (Arabic)" },
              admin: {
                placeholder: {
                  ar: "مثال: فني تبريد وتكييف",
                  en: "مثال: فني تبريد وتكييف",
                },
              },
              required: true,
            },
            {
              name: "titleEn",
              type: "text",
              label: { ar: "اسم الوظيفة بالإنجليزية", en: "Job title (English)" },
              admin: {
                placeholder: {
                  ar: "Example: HVAC technician",
                  en: "Example: HVAC technician",
                },
              },
              required: true,
            },
          ],
        },
        {
          name: "Gallery",
          relationTo: "media",
          type: "upload",
          label: { ar: "معرض صور الدولة", en: "Country image gallery" },
          hasMany: true,
          minRows: 2,
          maxRows: 2,
          required: true,
          filterOptions: {
            mimeType: { contains: "image/" },
          },
          displayPreview: true,
          admin: {
            allowCreate: true,
            description: {
              ar: "اختر صورتين فقط للدولة.",
              en: "Choose exactly two images for the country.",
            },
          },
        },
      ],
    },
    {
      slug: "candidates",
      labels: {
        singular: { ar: "مرشح", en: "Candidate" },
        plural: { ar: "المرشحون", en: "Candidates" },
      },
      admin: {
        useAsTitle: "nameEn",
        listSearchableFields: ["nameAr", "nameEn", "jobAr", "jobEn"],
        defaultColumns: ["nameAr", "nameEn", "jobAr", "country", "service", "listingType", "isPublished", "order"],
        defaultSort: "order",
      },
      access: {
        read: () => true,
        create: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        update: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        delete: ({ req }) => req.user?.role === "admin",
      },
      fields: [
        {
          name: "nameAr",
          type: "text",
          label: { ar: "الاسم بالعربية", en: "Name (Arabic)" },
          admin: {
            placeholder: {
              ar: "اكتب الاسم بالعربية",
              en: "Enter the name in Arabic",
            },
          },
        },
        {
          name: "nameEn",
          type: "text",
          required: true,
          label: { ar: "الاسم بالإنجليزية", en: "Name (English)" },
          admin: {
            placeholder: {
              ar: "مثال: Jawaher Abidi Yusuf",
              en: "Enter the name in English",
            },
          },
        },
        {
          name: "jobAr",
          type: "text",
          required: true,
          label: { ar: "المهنة بالعربية", en: "Job (Arabic)" },
          admin: {
            placeholder: {
              ar: "مثال: عاملة منزلية",
              en: "Example: Domestic worker",
            },
          },
        },
        {
          name: "jobEn",
          type: "text",
          required: true,
          label: { ar: "المهنة بالإنجليزية", en: "Job (English)" },
          admin: {
            placeholder: {
              ar: "Example: Domestic worker",
              en: "Example: Domestic worker",
            },
          },
        },
        {
          name: "listingType",
          type: "select",
          required: true,
          defaultValue: "recruitment",
          options: [
            { label: { ar: "استقدام", en: "Recruitment" }, value: "recruitment" },
            { label: { ar: "إيجار", en: "Rental" }, value: "rental" },
          ],
          label: { ar: "نوع العرض", en: "Listing type" },
        },
        {
          name: "service",
          type: "relationship",
          relationTo: "services",
          required: true,
          hasMany: false,
          label: { ar: "الخدمة", en: "Service" },
          admin: {
            description: {
              ar: "اختر الخدمة المرتبطة بهذا المرشح.",
              en: "Choose the service associated with this candidate.",
            },
          },
        },
        {
          name: "country",
          type: "relationship",
          relationTo: "countries",
          required: true,
          label: { ar: "الدولة", en: "Country" },
          admin: {
            description: {
              ar: "اختر جنسية المرشح من الدول المسجلة؛ الاسم المعروض بالموقع يتغير حسب اللغة.",
              en: "Select the candidate's nationality from the available countries; its displayed name follows the site language.",
            },
          },
        },
        {
          name: "nationalityAr",
          type: "text",
          required: true,
          label: { ar: "الجنسية بالعربية", en: "Nationality (Arabic)" },
          admin: { hidden: true },
        },
        {
          name: "nationalityEn",
          type: "text",
          required: true,
          label: { ar: "الجنسية بالإنجليزية", en: "Nationality (English)" },
          admin: { hidden: true },
        },
        {
          name: "religion",
          type: "select",
          required: true,
          defaultValue: "muslim",
          options: [
            { label: { ar: "مسلم", en: "Muslim" }, value: "muslim" },
            { label: { ar: "مسيحي", en: "Christian" }, value: "christian" },
            { label: { ar: "أخرى", en: "Other" }, value: "other" },
          ],
          label: { ar: "الديانة", en: "Religion" },
          admin: {
            placeholder: {
              ar: "اختر الديانة",
              en: "Select a religion",
            },
          },
        },
        {
          name: "socialStatusAr",
          type: "select",
          required: true,
          options: [
            { label: "أعزب", value: "أعزب" },
            { label: "عزباء", value: "عزباء" },
            { label: "متزوج", value: "متزوج" },
            { label: "متزوجة", value: "متزوجة" },
            { label: "مطلق", value: "مطلق" },
            { label: "مطلقة", value: "مطلقة" },
            { label: "أرمل", value: "أرمل" },
            { label: "أرملة", value: "أرملة" },
          ],
          label: { ar: "الحالة الاجتماعية بالعربية", en: "Social status (Arabic)" },
        },
        {
          name: "socialStatusEn",
          type: "select",
          required: true,
          options: [
            { label: "Single", value: "Single" },
            { label: "Married", value: "Married" },
            { label: "Divorced", value: "Divorced" },
            { label: "Widowed", value: "Widowed" },
          ],
          label: { ar: "الحالة الاجتماعية بالإنجليزية", en: "Social status (English)" },
        },
        {
          name: "age",
          type: "number",
          required: true,
          min: 18,
          max: 100,
          label: { ar: "العمر", en: "Age" },
          admin: {
            placeholder: {
              ar: "أدخل العمر",
              en: "Enter age",
            },
          },
        },
        {
          name: "experience",
          type: "number",
          required: true,
          min: 0,
          max: 50,
          label: { ar: "سنوات الخبرة", en: "Years of experience" },
          admin: {
            placeholder: {
              ar: "أدخل عدد سنوات الخبرة",
              en: "Enter years of experience",
            },
          },
        },
        {
          name: "recruitmentCost",
          type: "number",
          required: true,
          min: 0,
          label: { ar: "السعر", en: "Price" },
          admin: {
            placeholder: {
              ar: "أدخل السعر بالريال السعودي",
              en: "Enter the cost in Saudi riyals",
            },
          },
        },
        {
          name: "images",
          type: "upload",
          relationTo: "media",
          hasMany: true,
          maxRows: 10,
          filterOptions: {
            mimeType: { contains: "image/" },
          },
          label: { ar: "صور المرشح", en: "Candidate images" },
          admin: {
            allowCreate: true,
            description: {
              ar: "ارفع الصور من هذا الحقل أو اختر صورًا مرفوعة سابقًا. يمكن إضافة حتى 10 صور.",
              en: "Upload photos here or choose existing uploads. You can add up to 10 images.",
            },
          },
        },
        {
          name: "videoSourceType",
          type: "select",
          required: true,
          defaultValue: "file",
          options: [
            {
              label: { ar: "رفع ملف فيديو (مفضل)", en: "Upload video file (preferred)" },
              value: "file",
            },
            {
              label: { ar: "إضافة رابط فيديو", en: "Add video link" },
              value: "url",
            },
          ],
          label: { ar: "طريقة إضافة الفيديو", en: "Video source" },
        },
        {
          name: "video",
          type: "upload",
          relationTo: "media",
          filterOptions: {
            mimeType: { contains: "video/" },
          },
          label: { ar: "ملف الفيديو", en: "Video file" },
          admin: {
            allowCreate: true,
            condition: (_, siblingData) => siblingData?.videoSourceType === "file",
            description: {
              ar: "ارفع ملف فيديو إذا كان مصدر الفيديو المحدد هو الملف.",
              en: "Upload a video file when the selected video source is file.",
            },
          },
        },
        {
          name: "videoUrl",
          type: "text",
          label: { ar: "رابط فيديو خارجي (اختياري)", en: "External video URL (optional)" },
          admin: {
            condition: (_, siblingData) => siblingData?.videoSourceType === "url",
            description: {
              ar: "أدخل رابطًا إذا كان مصدر الفيديو المحدد هو الرابط. اترك الحقل فارغًا عند رفع ملف.",
              en: "Enter a URL when the selected video source is link. Leave empty when uploading a file.",
            },
            placeholder: {
              ar: "مثال: https://youtube.com/watch?v=...",
              en: "Example: https://youtube.com/watch?v=...",
            },
          },
        },
        {
          name: "cv",
          type: "upload",
          relationTo: "media",
          label: { ar: "السيرة الذاتية", en: "CV" },
          admin: {
            allowCreate: true,
            description: {
              ar: "ارفع السيرة الذاتية من هذا الحقل أو اختر ملفًا مرفوعًا سابقًا. يظهر رابط العرض والتنزيل في الموقع.",
              en: "Upload the CV here or choose an existing file. View and download links appear on the site.",
            },
          },
        },
        {
          name: "order",
          type: "number",
          defaultValue: 0,
          label: { ar: "ترتيب العرض", en: "Display order" },
          admin: {
            placeholder: {
              ar: "مثال: 1",
              en: "Example: 1",
            },
          },
        },
        {
          name: "isPublished",
          type: "checkbox",
          defaultValue: true,
          label: { ar: "منشور", en: "Published" },
        },
      ],
      hooks: {
        beforeValidate: [
          async ({ data, originalDoc, req }) => {
            const countryRelation = data?.country ?? originalDoc?.country;
            const countryId =
              countryRelation && typeof countryRelation === "object"
                ? countryRelation.id
                : countryRelation;
            if (countryId === null || countryId === undefined || countryId === "") {
              return data;
            }

            const country = await req.payload.findByID({
              collection: "countries",
              id: countryId,
              depth: 0,
              locale: "all",
              overrideAccess: true,
              req,
            });
            const getLocalizedText = (value, locale) => {
              if (typeof value === "string") return value;
              if (!value || typeof value !== "object") return "";
              return value[locale] || value.ar || value.en || "";
            };

            return {
              ...data,
              nationalityAr: getLocalizedText(country.nameAr, "ar"),
              nationalityEn: getLocalizedText(country.nameEn, "en"),
            };
          },
        ],
      },
    },
    {
      slug: "category",
      labels: {
        singular: { ar: "تصنيف", en: "Category" },
        plural: { ar: "تصنيفات المقالات", en: "Blog Categories" },
      },
      admin: {
        useAsTitle: "titleAr",
        defaultColumns: ["titleAr", "titleEn", "slugEn", "createdAt"],
      },
      access: {
        read: () => true,
        create: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        update: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        delete: ({ req }) => req.user?.role === "admin",
      },
      hooks: {
        beforeValidate: [
          ({ data, originalDoc }) => {
            const titleEn = data?.titleEn ?? originalDoc?.titleEn;

            return {
              ...data,
              slugEn: titleEn ? createSlug(titleEn) : "",
            };
          },
        ],
      },
      fields: [
        {
          name: "titleAr",
          type: "text",
          unique: true,
          required: true,
          label: { ar: "العنوان بالعربية", en: "Title (Arabic)" },
        },
        {
          name: "titleEn",
          type: "text",
          unique: true,
          required: true,
          label: { ar: "العنوان بالإنجليزية", en: "Title (English)" },
        },
        {
          name: "slugEn",
          type: "text",
          unique: true,
          hidden:true,
          required: true,
          label: { ar: "الرابط بالإنجليزية", en: "English slug" },
          admin: {
            readOnly: true,
          },
        },
      ],
    },
    {
      slug: "blog",
      labels: {
        singular: { ar: "مقال", en: "Blog post" },
        plural: { ar: "المقالات", en: "Blog posts" },
      },
      admin: {
        useAsTitle: "titleAr",
        defaultColumns: [
          "titleAr",
          "titleEn",
          "slugEn",
          "category",
          "author",
          "isFeature",
          "createdAt",
        ],
      },
      access: {
        read: () => true,
        create: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        update: ({ req }) => ["admin", "editor"].includes(req.user?.role),
        delete: ({ req }) => req.user?.role === "admin",
      },
      hooks: {
        beforeValidate: [
          ({ data, originalDoc }) => {
            const titleEn = data?.titleEn ?? originalDoc?.titleEn;

            if (!data) return data;

            if (typeof titleEn === "string") data.slugEn = createSlug(titleEn);

            return data;
          },
        ],
        beforeChange: [
          async ({ data, originalDoc, req }) => {
            if (!(data?.isFeature ?? originalDoc?.isFeature)) return data;

            const featuredPosts = await req.payload.find({
              collection: "blog",
              depth: 0,
              overrideAccess: true,
              pagination: false,
              req,
              where: {
                isFeature: { equals: true },
              },
            });

            for (const featuredPost of featuredPosts.docs) {
              if (featuredPost.id === originalDoc?.id) continue;

              await req.payload.update({
                collection: "blog",
                id: featuredPost.id,
                data: { isFeature: false },
                overrideAccess: true,
                req,
              });
            }

            return data;
          },
        ],
      },
      fields: [
        {
          name: "category",
          type: "relationship",
          relationTo: "category",
          required: true,
          label: { ar: "التصنيف", en: "Category" },
        },
        {
          name: "slugEn",
          type: "text",
          unique: true,
          hidden:true,
          required: true,
          label: { ar: "الرابط بالإنجليزية", en: "English slug" },
          admin: {
            readOnly: true,
          },
        },
        {
          name: "titleAr",
          type: "text",
          unique: true,
          required: true,
          label: { ar: "العنوان بالعربية", en: "Title (Arabic)" },
        },
        {
          name: "titleEn",
          type: "text",
          unique: true,
          required: true,
          label: { ar: "العنوان بالإنجليزية", en: "Title (English)" },
        },
        {
          name: "descAr",
          type: "textarea",
          label: { ar: "الوصف بالعربية", en: "Description (Arabic)" },
        },
        {
          name: "descEn",
          type: "textarea",
          label: { ar: "الوصف بالإنجليزية", en: "Description (English)" },
        },
        {
          name: "author",
          type: "text",
          label: { ar: "كاتب المقالة", en: "Article author" },
          admin: {
            placeholder: {
              ar: "اكتب اسم كاتب المقالة",
              en: "Enter the article author's name",
            },
          },
        },
        {
          name: "img",
          type: "upload",
          relationTo: "media",
          label: { ar: "صورة المقال", en: "Blog image" },
          admin: {
            allowCreate: true,
          },
        },
        {
          name: "isFeature",
          type: "checkbox",
          defaultValue: false,
          label: { ar: "مقال مميز", en: "Featured post" },
        },
        {
          name: "contentAr",
          type: "richText",
          label: { ar: "المحتوى بالعربية", en: "Content (Arabic)" },
        },
        {
          name: "contentEn",
          type: "richText",
          label: { ar: "المحتوى بالإنجليزية", en: "Content (English)" },
        },
        {
          name: "seo",
          type: "group",
          label: { ar: "إعدادات SEO للمقال", en: "Article SEO settings" },
          fields: createSeoFields(),
        },
      ],
    }
  ],

  globals: [
    {
      slug: "home-page",
      label: { ar: "محتوى الصفحة الرئيسية", en: "Homepage content" },
      access: {
        read: () => true,
        update: ({ req }) => ["admin", "editor"].includes(req.user?.role),
      },
      fields: [
        {
          name: "sections",
          type: "array",
          defaultValue: homeSectionOptions.map(({ value }, index) => ({
            sectionKey: value,
            enabled: true,
            order: index + 1,
          })),
          label: { ar: "ترتيب وإظهار الأقسام", en: "Section order and visibility" },
          admin: {
            description: {
              ar: "غيّر ترتيب الأرقام لإعادة ترتيب الأقسام. إلغاء التحديد يخفي القسم. عند ترك القائمة فارغة يظهر الترتيب الافتراضي كاملًا.",
              en: "Change order numbers to reorder sections. Uncheck enabled to hide a section. An empty list keeps the default order and visibility.",
            },
          },
          fields: [
            {
              name: "sectionKey",
              type: "select",
              required: true,
              options: homeSectionOptions,
              label: { ar: "القسم", en: "Section" },
            },
            {
              name: "enabled",
              type: "checkbox",
              defaultValue: true,
              label: { ar: "ظاهر في الصفحة", en: "Visible on page" },
            },
            {
              name: "order",
              type: "number",
              min: 1,
              label: { ar: "ترتيب العرض", en: "Display order" },
              admin: { placeholder: { ar: "مثال: 1", en: "Example: 1" } },
            },
          ],
        },
        {
          type: "tabs",
          tabs: [
            {
              label: { ar: "المقدمة", en: "Hero" },
              fields: [
                homeCopyGroup("hero", "مقدمة الصفحة", [
                  ...localizedHomeText("titleStart", "السطر الأول للعنوان"),
                  ...localizedHomeText("titleAccent", "السطر المميز للعنوان"),
                  ...localizedHomeText("description", "الوصف", { textarea: true }),
                  ...homeLegacyTextFields("primaryCta"),
                  ...homeLegacyTextFields("secondaryCta"),
                  ...homeLegacyTextFields("galleryLabel"),
                  {
                    name: "gallery",
                    type: "array",
                    label: { ar: "صور المقدمة", en: "Hero gallery images" },
                    minRows: 0,
                    maxRows: 5,
                    fields: [
                      {
                        name: "image",
                        type: "upload",
                        relationTo: "media",
                        label: { ar: "الصورة", en: "Image" },
                      },
                      ...localizedHomeText("alt", "وصف الصورة"),
                    ],
                  },
                ]),
              ],
            },
            {
              label: { ar: "المميزات", en: "Features" },
              fields: [
                homeCopyGroup("features", "قسم المميزات", [
                  ...localizedHomeText("title", "العنوان"),
                  ...localizedHomeText("description", "الوصف", { textarea: true }),
                  ...homeLegacyTextFields("primaryCta"),
                  ...homeLegacyTextFields("secondaryCta"),
                  ...["license", "quality", "experience"].flatMap((key) => [
                    homeCopyGroup(key, homeFeatureCardLabels[key], [
                      ...localizedHomeText("title", "العنوان"),
                      ...localizedHomeText("description", "الوصف", { textarea: true }),
                      ...(key === "license"
                        ? [...localizedHomeText("number", "رقم الترخيص")]
                        : []),
                    ]),
                  ]),
                ]),
              ],
            },
            {
              label: { ar: "الحلول", en: "Solutions" },
              fields: [
                homeCopyGroup("solutions", "الحلول", [
                  {
                    name: "services",
                    type: "relationship",
                    relationTo: "services",
                    hasMany: true,
                    label: {
                      ar: "الخدمات المعروضة كحلول",
                      en: "Services shown as solutions",
                    },
                    admin: {
                      description: {
                        ar: "اختر الخدمات المنشورة التي ستظهر في بطاقات قسم الحلول. ترتيب الاختيار هو ترتيب العرض.",
                        en: "Choose published services to show in the solutions cards. Selection order controls display order.",
                      },
                    },
                  },
                  ...localizedHomeText("title", "العنوان"),
                  ...localizedHomeText("description", "الوصف", { textarea: true }),
                  ...homeLegacyTextFields("primaryCta"),
                  ...homeLegacyTextFields("secondaryCta"),
                  ...homeLegacyTextFields("cardCta"),
                ]),
              ],
            },
            {
              label: { ar: "الإحصائيات", en: "Statistics" },
              fields: [
                homeCopyGroup("stats", "الإحصائيات", [
                  ...homeLegacyTextFields("sectionLabel"),
                  {
                    name: "backgroundImage",
                    type: "upload",
                    relationTo: "media",
                    label: { ar: "خلفية الإحصائيات", en: "Statistics background" },
                    admin: { hidden: true },
                  },
                  ...localizedHomeText("supportLabel", "وصف دعم العملاء"),
                  { name: "supportValue", type: "number", min: 0, label: { ar: "قيمة دعم العملاء القديمة", en: "Legacy support value" }, admin: { hidden: true } },
                  ...homeLegacyTextFields("supportSuffix"),
                  ...localizedHomeText("supportDisplay", "القيمة المعروضة"),
                  ...localizedHomeText("countriesLabel", "وصف الدول"),
                  ...homeLegacyTextFields("countriesPrefix"),
                  ...homeLegacyTextFields("countriesSuffix"),
                  ...localizedHomeText("countriesFormat", "تنسيق عدد الدول"),
                  ...localizedHomeText("licenseLabel", "وصف الترخيص"),
                  { name: "licenseValue", type: "number", min: 0, max: 100, label: { ar: "نسبة الترخيص", en: "License percentage" }, admin: { placeholder: { ar: "100", en: "100" } } },
                ]),
              ],
            },
            {
              label: { ar: "الدول", en: "Countries" },
              fields: [
                homeCopyGroup("countries", "قسم الدول", [
                  ...localizedHomeText("title", "العنوان"),
                  ...localizedHomeText("description", "الوصف", { textarea: true }),
                  { name: "itemsLimit", type: "number", min: 1, max: 24, label: { ar: "عدد الدول المعروضة", en: "Number of countries" }, admin: { hidden: true } },
                  ...localizedHomeText("browse", "نص رابط التصفح"),
                  ...localizedHomeText("priceStartsFrom", "نص السعر يبدأ من"),
                  ...localizedHomeText("currency", "العملة"),
                  ...homeLegacyTextFields("primaryCta"),
                  ...homeLegacyTextFields("secondaryCta"),
                  ...homeLegacyTextFields("chooseCountry"),
                  ...homeLegacyTextFields("jobsTitle"),
                  ...homeLegacyTextFields("galleryTitle"),
                  ...homeLegacyTextFields("emptyState"),
                ]),
              ],
            },
            {
              label: { ar: "آراء العملاء", en: "Customer reviews" },
              fields: [
                homeCopyGroup("comments", "آراء العملاء", [
                  ...localizedHomeText("title", "العنوان"),
                  ...localizedHomeText("description", "الوصف", { textarea: true }),
                  ...homeLegacyTextFields("addReview"),
                  ...homeLegacyTextFields("emptyState"),
                ]),
              ],
            },
            {
              label: { ar: "بانر التوظيف", en: "Recruitment banner" },
              fields: [
                homeCopyGroup("recruitmentBanner", "بانر التوظيف", [
                  ...localizedHomeText("title", "العنوان", { textarea: true }),
                  ...localizedHomeText("description", "الوصف", { textarea: true }),
                  ...localizedHomeText("cta", "نص الزر"),
                  ...localizedHomeText("imageAlt", "وصف الصورة"),
                  {
                    name: "image",
                    type: "upload",
                    relationTo: "media",
                    label: { ar: "الصورة", en: "Image" },
                  },
                ]),
              ],
            },
            {
              label: { ar: "العملاء", en: "Customers" },
              fields: [
                homeCopyGroup("customers", "قسم العملاء", [
                  ...localizedHomeText("title", "العنوان"),
                  ...localizedHomeText("description", "الوصف", { textarea: true }),
                  ...homeLegacyTextFields("contact"),
                  ...homeLegacyTextFields("whatsapp"),
                  ...homeLegacyTextFields("emptyState"),
                ]),
              ],
            },
            {
              label: { ar: "الأسئلة الشائعة", en: "FAQ" },
              fields: [
                homeCopyGroup("faq", "قسم الأسئلة الشائعة", [
                  ...localizedHomeText("title", "العنوان"),
                  ...localizedHomeText("description", "الوصف", { textarea: true }),
                  ...localizedHomeText("ctaTitle", "عنوان دعوة التواصل"),
                  ...localizedHomeText("ctaDescription", "وصف دعوة التواصل", { textarea: true }),
                  ...localizedHomeText("ctaButton", "نص زر التواصل"),
                  ...homeLegacyTextFields("emptyState"),
                ]),
              ],
            },
            {
              label: { ar: "الشركاء", en: "Partners" },
              fields: [
                homeCopyGroup("partners", "قسم الشركاء", [
                  ...localizedHomeText("title", "العنوان"),
                  ...localizedHomeText("description", "الوصف", { textarea: true }),
                  ...homeLegacyTextFields("cta"),
                  ...homeLegacyTextFields("logosLabel"),
                ]),
              ],
            },
            {
              label: { ar: "المدونة", en: "Blog" },
              fields: [
                homeCopyGroup("blog", "قسم المدونة", [
                  ...localizedHomeText("title", "العنوان"),
                  ...localizedHomeText("description", "الوصف", { textarea: true }),
                  ...homeLegacyTextFields("browseMore"),
                  ...homeLegacyTextFields("readMore"),
                  { name: "postLimit", type: "number", min: 1, max: 12, label: { ar: "عدد المقالات المعروضة", en: "Number of articles" }, admin: { placeholder: { ar: "3", en: "3" } } },
                ]),
              ],
            },
          ],
        },
      ],
    },
    {
      slug: "services-page",
      label: { ar: "محتوى صفحة الخدمات", en: "Services page content" },
      access: {
        read: () => true,
        update: ({ req }) => ["admin", "editor"].includes(req.user?.role),
      },
      fields: [
        {
          name: "sections",
          type: "array",
          label: { ar: "ترتيب وإظهار الأقسام", en: "Section order and visibility" },
          defaultValue: ["hero", "stats", "services", "customers", "recruitmentBanner", "comments", "blog"].map((sectionKey, index) => ({ sectionKey, enabled: true, order: index + 1 })),
          fields: [
            { name: "sectionKey", type: "select", required: true, options: [
              { label: { ar: "المقدمة", en: "Hero" }, value: "hero" },
              { label: { ar: "الإحصائيات", en: "Statistics" }, value: "stats" },
              { label: { ar: "الخدمات", en: "Services" }, value: "services" },
              { label: { ar: "العملاء", en: "Customers" }, value: "customers" },
              { label: { ar: "بانر طلب العمالة", en: "Recruitment banner" }, value: "recruitmentBanner" },
              { label: { ar: "آراء العملاء", en: "Customer reviews" }, value: "comments" },
              { label: { ar: "المقالات", en: "Articles" }, value: "blog" },
            ], label: { ar: "القسم", en: "Section" } },
            { name: "enabled", type: "checkbox", defaultValue: true, label: { ar: "ظاهر", en: "Visible" } },
            { name: "order", type: "number", min: 1, label: { ar: "ترتيب العرض", en: "Display order" } },
          ],
        },
        homeCopyGroup("hero", "مقدمة صفحة الخدمات", [
          ...localizedHomeText("title", "العنوان"),
          ...localizedHomeText("description", "الوصف", { textarea: true }),
          {
            name: "image",
            type: "upload",
            relationTo: "media",
            label: { ar: "صورة المقدمة", en: "Intro image" },
          },
          ...localizedHomeText("imageAlt", "وصف الصورة"),
        ]),
        homeCopyGroup("customers", "قسم العملاء", [
          ...localizedHomeText("title", "العنوان"),
          ...localizedHomeText("description", "الوصف", { textarea: true }),
        ]),
        homeCopyGroup("blog", "قسم المقالات", [
          ...localizedHomeText("title", "العنوان"),
          ...localizedHomeText("description", "الوصف", { textarea: true }),
          { name: "postLimit", type: "number", min: 1, max: 12, defaultValue: 3, label: { ar: "عدد المقالات المعروضة", en: "Number of articles" } },
        ]),
        homeCopyGroup("stats", "قسم الإحصائيات", [
          ...homeLegacyTextFields("sectionLabel"),
          { name: "backgroundImage", type: "upload", relationTo: "media", label: { ar: "خلفية الإحصائيات", en: "Statistics background" }, admin: { hidden: true } },
          ...localizedHomeText("supportLabel", "وصف دعم العملاء"),
          { name: "supportValue", type: "number", min: 0, label: { ar: "قيمة دعم العملاء القديمة", en: "Legacy support value" }, admin: { hidden: true } },
          ...homeLegacyTextFields("supportSuffix"),
          ...localizedHomeText("supportDisplay", "القيمة المعروضة"),
          ...localizedHomeText("countriesLabel", "وصف الدول"),
          ...homeLegacyTextFields("countriesPrefix"),
          ...homeLegacyTextFields("countriesSuffix"),
          ...localizedHomeText("countriesFormat", "تنسيق عدد الدول"),
          ...localizedHomeText("licenseLabel", "وصف الترخيص"),
          { name: "licenseValue", type: "number", min: 0, max: 100, label: { ar: "نسبة الترخيص", en: "License percentage" }, admin: { placeholder: { ar: "100", en: "100" } } },
        ]),
        homeCopyGroup("recruitmentBanner", "بانر طلب العمالة", [
          ...localizedHomeText("title", "العنوان"),
          ...localizedHomeText("description", "الوصف", { textarea: true }),
          { name: "image", type: "upload", relationTo: "media", label: { ar: "الصورة", en: "Image" } },
          ...localizedHomeText("imageAlt", "وصف الصورة"),
        ]),
        homeCopyGroup("comments", "قسم آراء العملاء", [
          ...localizedHomeText("title", "العنوان"),
          ...localizedHomeText("description", "الوصف", { textarea: true }),
        ]),
      ],
    },
    {
      slug: "countries-page",
      label: { ar: "محتوى صفحة الدول", en: "Countries page content" },
      access: { read: () => true, update: ({ req }) => ["admin", "editor"].includes(req.user?.role) },
      fields: [
        { name: "sections", type: "array", label: { ar: "ترتيب وإظهار الأقسام", en: "Section order and visibility" },
          defaultValue: ["hero", "countries", "stats", "customers", "comments", "faq", "blog"].map((sectionKey, index) => ({ sectionKey, enabled: true, order: index + 1 })),
          fields: [
            { name: "sectionKey", type: "select", required: true, label: { ar: "القسم", en: "Section" }, options: [
              { label: { ar: "المقدمة", en: "Hero" }, value: "hero" }, { label: { ar: "الدول", en: "Countries" }, value: "countries" },
              { label: { ar: "الإحصائيات", en: "Statistics" }, value: "stats" }, { label: { ar: "العملاء", en: "Customers" }, value: "customers" },
              { label: { ar: "آراء العملاء", en: "Customer reviews" }, value: "comments" }, { label: { ar: "الأسئلة الشائعة", en: "FAQ" }, value: "faq" },
              { label: { ar: "المقالات", en: "Articles" }, value: "blog" },
            ] },
            { name: "enabled", type: "checkbox", defaultValue: true, label: { ar: "ظاهر", en: "Visible" } },
            { name: "order", type: "number", min: 1, label: { ar: "ترتيب العرض", en: "Display order" } },
          ] },
        homeCopyGroup("hero", "مقدمة صفحة الدول", [
          ...localizedHomeText("title", "العنوان"), ...localizedHomeText("description", "الوصف", { textarea: true }),
          { name: "image", type: "upload", relationTo: "media", label: { ar: "صورة المقدمة", en: "Intro image" } }, ...localizedHomeText("imageAlt", "وصف الصورة"),
        ]),
        homeCopyGroup("countries", "محتوى قسم الدول", [
          ...localizedHomeText("title", "العنوان"),
          ...localizedHomeText("description", "الوصف", { textarea: true }),
        ]),
        homeCopyGroup("stats", "قسم الإحصائيات", [
          ...homeLegacyTextFields("sectionLabel"), { name: "backgroundImage", type: "upload", relationTo: "media", label: { ar: "خلفية الإحصائيات", en: "Statistics background" }, admin: { hidden: true } },
          ...localizedHomeText("supportLabel", "وصف دعم العملاء"), { name: "supportValue", type: "number", min: 0, admin: { hidden: true } }, ...homeLegacyTextFields("supportSuffix"),
          ...localizedHomeText("supportDisplay", "القيمة المعروضة"), ...localizedHomeText("countriesLabel", "وصف الدول"), ...homeLegacyTextFields("countriesPrefix"), ...homeLegacyTextFields("countriesSuffix"),
          ...localizedHomeText("countriesFormat", "تنسيق عدد الدول"), ...localizedHomeText("licenseLabel", "وصف الترخيص"), { name: "licenseValue", type: "number", min: 0, max: 100, label: { ar: "نسبة الترخيص", en: "License percentage" } },
        ]),
        ...["customers", "comments", "faq"].map((key) => homeCopyGroup(key, key === "faq" ? "الأسئلة الشائعة" : key === "comments" ? "آراء العملاء" : "قسم العملاء", [
          ...localizedHomeText("title", "العنوان"), ...localizedHomeText("description", "الوصف", { textarea: true }),
        ])),
        homeCopyGroup("blog", "قسم المقالات", [ ...localizedHomeText("title", "العنوان"), ...localizedHomeText("description", "الوصف", { textarea: true }), { name: "postLimit", type: "number", min: 1, max: 12, defaultValue: 3, label: { ar: "عدد المقالات المعروضة", en: "Number of articles" } } ]),
      ],
    },
    {
      slug: "customer-service-page",
      label: { ar: "محتوى صفحة خدمة العملاء", en: "Customer service page content" },
      access: { read: () => true, update: ({ req }) => ["admin", "editor"].includes(req.user?.role) },
      fields: [
        { name: "sections", type: "array", label: { ar: "ترتيب وإظهار الأقسام", en: "Section order and visibility" }, defaultValue: ["hero", "team", "faq", "blog"].map((sectionKey, index) => ({ sectionKey, enabled: true, order: index + 1 })), fields: [
          { name: "sectionKey", type: "select", required: true, label: { ar: "القسم", en: "Section" }, options: [{ label: { ar: "المقدمة", en: "Hero" }, value: "hero" }, { label: { ar: "فريق خدمة العملاء", en: "Customer service team" }, value: "team" }, { label: { ar: "الأسئلة الشائعة", en: "FAQ" }, value: "faq" }, { label: { ar: "المقالات", en: "Articles" }, value: "blog" }] },
          { name: "enabled", type: "checkbox", defaultValue: true, label: { ar: "ظاهر", en: "Visible" } }, { name: "order", type: "number", min: 1, label: { ar: "ترتيب العرض", en: "Display order" } },
        ] },
        homeCopyGroup("hero", "مقدمة صفحة خدمة العملاء", [...localizedHomeText("title", "العنوان"), ...localizedHomeText("description", "الوصف", { textarea: true }), { name: "image", type: "upload", relationTo: "media", label: { ar: "صورة المقدمة", en: "Intro image" } }, ...localizedHomeText("imageAlt", "وصف الصورة")]),
        homeCopyGroup("team", "قسم فريق خدمة العملاء", [...localizedHomeText("searchLabel", "عنوان البحث"), ...localizedHomeText("searchPlaceholder", "نص حقل البحث")]),
        homeCopyGroup("faq", "قسم الأسئلة الشائعة", [...localizedHomeText("title", "العنوان"), ...localizedHomeText("description", "الوصف", { textarea: true })]),
        homeCopyGroup("blog", "قسم المقالات", [...localizedHomeText("title", "العنوان"), ...localizedHomeText("description", "الوصف", { textarea: true }), { name: "postLimit", type: "number", min: 1, max: 12, defaultValue: 3, label: { ar: "عدد المقالات المعروضة", en: "Number of articles" } }]),
      ],
    },
    {
      slug: "feedback-page",
      label: { ar: "محتوى صفحة الشكاوى والمقترحات", en: "Complaints and suggestions page content" },
      access: { read: () => true, update: ({ req }) => ["admin", "editor"].includes(req.user?.role) },
      fields: [
        { name: "sections", type: "array", label: { ar: "ترتيب وإظهار الأقسام", en: "Section order and visibility" }, defaultValue: ["hero", "form", "customers", "faq"].map((sectionKey, index) => ({ sectionKey, enabled: true, order: index + 1 })), fields: [
          { name: "sectionKey", type: "select", required: true, label: { ar: "القسم", en: "Section" }, options: [{ label: { ar: "المقدمة", en: "Hero" }, value: "hero" }, { label: { ar: "نموذج الشكوى", en: "Feedback form" }, value: "form" }, { label: { ar: "العملاء", en: "Customers" }, value: "customers" }, { label: { ar: "الأسئلة الشائعة", en: "FAQ" }, value: "faq" }] },
          { name: "enabled", type: "checkbox", defaultValue: true, label: { ar: "ظاهر", en: "Visible" } }, { name: "order", type: "number", min: 1, label: { ar: "ترتيب العرض", en: "Display order" } },
        ] },
        homeCopyGroup("hero", "مقدمة صفحة الشكاوى والمقترحات", [...localizedHomeText("title", "العنوان"), ...localizedHomeText("description", "الوصف", { textarea: true }), { name: "image", type: "upload", relationTo: "media", label: { ar: "صورة المقدمة", en: "Intro image" } }, ...localizedHomeText("imageAlt", "وصف الصورة")]),
        homeCopyGroup("customers", "قسم العملاء", [...localizedHomeText("title", "العنوان"), ...localizedHomeText("description", "الوصف", { textarea: true })]),
        homeCopyGroup("faq", "قسم الأسئلة الشائعة", [...localizedHomeText("title", "العنوان"), ...localizedHomeText("description", "الوصف", { textarea: true })]),
      ],
    },
    {
      slug: "about-page",
      label: { ar: "محتوى صفحة من نحن", en: "About page content" },
      access: { read: () => true, update: ({ req }) => ["admin", "editor"].includes(req.user?.role) },
      fields: [
        { name: "sections", type: "array", label: { ar: "ترتيب وإظهار الأقسام", en: "Section order and visibility" }, defaultValue: ["hero", "office", "features", "solutions", "customers", "comments", "faq", "partners", "blog"].map((sectionKey, index) => ({ sectionKey, enabled: true, order: index + 1 })), fields: [
          { name: "sectionKey", type: "select", required: true, label: { ar: "القسم", en: "Section" }, options: [{label:{ar:"المقدمة",en:"Hero"},value:"hero"},{label:{ar:"الرؤية والرسالة",en:"Vision and mission"},value:"office"},{label:{ar:"المميزات",en:"Features"},value:"features"},{label:{ar:"الحلول",en:"Solutions"},value:"solutions"},{label:{ar:"العملاء",en:"Customers"},value:"customers"},{label:{ar:"الآراء",en:"Reviews"},value:"comments"},{label:{ar:"الأسئلة",en:"FAQ"},value:"faq"},{label:{ar:"الشركاء",en:"Partners"},value:"partners"},{label:{ar:"المقالات",en:"Articles"},value:"blog"}] },
          { name: "enabled", type: "checkbox", defaultValue: true, label: { ar: "ظاهر", en: "Visible" } }, { name: "order", type: "number", min: 1, label: { ar: "ترتيب العرض", en: "Display order" } },
        ] },
        homeCopyGroup("hero", "مقدمة من نحن", [...localizedHomeText("title", "العنوان"), ...localizedHomeText("description", "الوصف", {textarea:true}), {name:"image",type:"upload",relationTo:"media",label:{ar:"صورة المقدمة",en:"Intro image"}}, ...localizedHomeText("imageAlt","وصف الصورة")]),
        homeCopyGroup("office", "الرؤية والرسالة", [...localizedHomeText("missionTitle","عنوان الرسالة"), ...localizedHomeText("missionDescription","وصف الرسالة",{textarea:true}), {name:"missionGallery",type:"array",minRows:0,maxRows:3,label:{ar:"معرض صور الرسالة (حتى 3 صور)",en:"Mission gallery (up to 3 images)"},fields:[{name:"image",type:"upload",relationTo:"media",label:{ar:"الصورة",en:"Image"}}]}, ...localizedHomeText("visionTitle","عنوان الرؤية"), ...localizedHomeText("visionDescription","وصف الرؤية",{textarea:true}), {name:"visionGallery",type:"array",minRows:0,maxRows:4,label:{ar:"معرض صور الرؤية (حتى 4 صور)",en:"Vision gallery (up to 4 images)"},fields:[{name:"image",type:"upload",relationTo:"media",label:{ar:"الصورة",en:"Image"}}]}]),
        homeCopyGroup("features", "قسم المميزات", [...localizedHomeText("title","العنوان"), ...localizedHomeText("description","الوصف",{textarea:true}), ...[["license","بطاقة الترخيص"],["quality","بطاقة الجودة"],["experience","بطاقة الخبرة"]].flatMap(([key,label])=>homeCopyGroup(key,label,[...localizedHomeText("title","العنوان"),...localizedHomeText("description","الوصف",{textarea:true}),...(key==="license"?localizedHomeText("number","رقم الترخيص"):[])]))]),
        homeCopyGroup("solutions", "قسم الحلول", [...localizedHomeText("title","العنوان"), ...localizedHomeText("description","الوصف",{textarea:true})]),
        ...[["customers","قسم العملاء"],["comments","آراء العملاء"],["faq","قسم الأسئلة الشائعة"],["partners","قسم الشركاء"],["blog","قسم المدونة"]].map(([key,label])=>homeCopyGroup(key,label,[...localizedHomeText("title","العنوان"),...localizedHomeText("description","الوصف",{textarea:true}),...(key==="blog"?[{name:"postLimit",type:"number",min:1,max:12,defaultValue:3,label:{ar:"عدد المقالات المعروضة",en:"Number of articles"}}]:[])])),
      ],
    },
    ...[
      { slug: "faq-page", label: { ar: "محتوى صفحة الأسئلة الشائعة", en: "FAQ page content" }, sections: ["hero","questions","customers","blog"] },
      { slug: "blog-page", label: { ar: "محتوى صفحة المدونة", en: "Blog page content" }, sections: ["hero","articles","customers","faq"] },
      { slug: "contact-page", label: { ar: "محتوى صفحة اتصل بنا", en: "Contact page content" }, sections: ["hero","form","customers","recruitmentBanner"] },
      { slug: "review-page", label: { ar: "محتوى صفحة إضافة تعليق", en: "Add a review page content" }, sections: ["hero","form"] },
    ].map(({ slug, label, sections }) => ({
      slug, label, access: { read: () => true, update: ({ req }) => ["admin", "editor"].includes(req.user?.role) },
      fields: [
        { name: "sections", type: "array", label: { ar: "ترتيب وإظهار الأقسام", en: "Section order and visibility" }, defaultValue: sections.map((sectionKey,index)=>({sectionKey,enabled:true,order:index+1})), fields: [
          { name: "sectionKey", type: "select", required: true, label: { ar: "القسم", en: "Section" }, options: sections.map((value)=>({value,label:{ar:({hero:"المقدمة",questions:"الأسئلة",articles:"المقالات",customers:"العملاء",faq:"الأسئلة الشائعة",blog:"المدونة",form:"النموذج",recruitmentBanner:"بانر التواصل"})[value]||value,en:({hero:"Introduction",questions:"Questions",articles:"Articles",customers:"Customers",faq:"Frequently asked questions",blog:"Blog",form:"Form",recruitmentBanner:"Contact banner"})[value]||value}})) },
          { name: "enabled", type: "checkbox", defaultValue: true, label: { ar: "ظاهر", en: "Visible" } }, { name: "order", type: "number", min: 1, label: { ar: "ترتيب العرض", en: "Display order" } },
        ] },
        homeCopyGroup("hero", "مقدمة الصفحة", [...localizedHomeText("title","العنوان"),...localizedHomeText("description","الوصف",{textarea:true}),{name:"image",type:"upload",relationTo:"media",label:{ar:"صورة المقدمة",en:"Intro image"}},...localizedHomeText("imageAlt","وصف الصورة")]),
        ...sections.filter((key)=>!["hero","form","questions"].includes(key)).map((key)=>homeCopyGroup(key,({articles:"قسم المقالات",customers:"قسم العملاء",faq:"الأسئلة الشائعة",blog:"قسم المدونة",recruitmentBanner:"بانر التواصل"})[key]||key,[...(key!=="articles"?localizedHomeText("title","العنوان"):[]),...(key!=="articles"?localizedHomeText("description","الوصف",{textarea:true}):[]),...(key==="recruitmentBanner"?[{name:"image",type:"upload",relationTo:"media",label:{ar:"صورة البانر",en:"Banner image"}},...localizedHomeText("imageAlt","وصف الصورة")]:[]),...(key==="blog"||key==="articles"?[{name:"postLimit",type:"number",min:1,max:24,defaultValue:6,label:{ar:"عدد المقالات المعروضة",en:"Number of articles"}}]:[])])),
      ],
    })),
    {
      slug: "contact",
      label: { ar: "بيانات التواصل", en: "Contact information" },
      access: {
        read: () => true,
        update: ({ req }) => ["admin", "editor"].includes(req.user?.role),
      },
      fields: [
        {
          name: "customerService",
          type: "group",
          label: { ar: "خدمة العملاء", en: "Customer service" },
          fields: [
            {
              name: "email",
              type: "email",
              label: { ar: "البريد الإلكتروني", en: "Email" },
              admin: {
                placeholder: {
                  ar: "مثال: info@razan.com",
                  en: "Example: info@razan.com",
                },
              },
            },
            {
              name: "phones",
              type: "array",
              label: { ar: "أرقام الهاتف", en: "Phone numbers" },
              labels: {
                singular: { ar: "رقم", en: "Number" },
                plural: { ar: "أرقام", en: "Numbers" },
              },
              fields: [
                {
                  name: "number",
                  type: "text",
                  required: true,
                  label: { ar: "رقم الهاتف", en: "Phone number" },
                  admin: {
                    placeholder: { ar: "+966 11 410 7776", en: "+966 11 410 7776" },
                    rtl: false,
                  },
                },
              ],
            },
          ],
        },
        {
          name: "sales",
          type: "group",
          label: { ar: "المبيعات", en: "Sales" },
          fields: [
            {
              name: "email",
              type: "email",
              label: { ar: "البريد الإلكتروني", en: "Email" },
              admin: {
                placeholder: {
                  ar: "مثال: sales@razan.com",
                  en: "Example: sales@razan.com",
                },
              },
            },
            {
              name: "phones",
              type: "array",
              label: { ar: "أرقام الهاتف", en: "Phone numbers" },
              labels: {
                singular: { ar: "رقم", en: "Number" },
                plural: { ar: "أرقام", en: "Numbers" },
              },
              fields: [
                {
                  name: "number",
                  type: "text",
                  required: true,
                  label: { ar: "رقم الهاتف", en: "Phone number" },
                  admin: {
                    placeholder: { ar: "+966 11 410 7776", en: "+966 11 410 7776" },
                    rtl: false,
                  },
                },
              ],
            },
          ],
        },
        {
          name: "headquarters",
          type: "group",
          label: { ar: "المقر الرئيسي", en: "Headquarters" },
          fields: [
            {
              name: "addressAr",
              type: "text",
              label: { ar: "العنوان بالعربية", en: "Address (Arabic)" },
              admin: {
                placeholder: {
                  ar: "مثال: الرياض، المملكة العربية السعودية",
                  en: "Example: Riyadh, Saudi Arabia",
                },
              },
            },
            {
              name: "addressEn",
              type: "text",
              label: { ar: "العنوان بالإنجليزية", en: "Address (English)" },
              admin: {
                placeholder: {
                  ar: "مثال: Riyadh, Saudi Arabia",
                  en: "Example: Riyadh, Saudi Arabia",
                },
              },
            },
          ],
        },
        {
          name: "workingHoursAr",
          type: "text",
          label: { ar: "مواعيد العمل بالعربية", en: "Working hours (Arabic)" },
          admin: {
            placeholder: {
              ar: "الأحد - الخميس: 8 صباحًا - 4 مساءً",
              en: "Sunday - Thursday: 8 AM - 4 PM",
            },
          },
        },
        {
          name: "workingHoursEn",
          type: "text",
          label: { ar: "مواعيد العمل بالإنجليزية", en: "Working hours (English)" },
          admin: {
            placeholder: {
              ar: "Sunday - Thursday: 8 AM - 4 PM",
              en: "Sunday - Thursday: 8 AM - 4 PM",
            },
          },
        },
      ],
    },
    {
      slug: "seo",
      label: { ar: "إعدادات SEO", en: "SEO settings" },
      access: {
        read: () => true,
        update: ({ req }) => ["admin", "editor"].includes(req.user?.role),
      },
      fields: [
        {
          name: "siteName",
          type: "text",
          localized: true,
          label: { ar: "اسم الموقع", en: "Site name" },
          admin: {
            placeholder: {
              ar: "مثال: شركة رازان",
              en: "Example: Razan Company",
            },
          },
        },
        {
          name: "titleAr",
          type: "text",
          label: { ar: "العنوان الافتراضي بالعربية", en: "Default title (Arabic)" },
          admin: {
            placeholder: {
              ar: "مثال: شركة رازان لاستقدام العمالة",
              en: "Example: Razan Recruitment Company",
            },
          },
        },
        {
          name: "titleEn",
          type: "text",
          label: { ar: "العنوان الافتراضي بالإنجليزية", en: "Default title (English)" },
          admin: {
            placeholder: {
              ar: "Example: Razan Recruitment Company",
              en: "Example: Razan Recruitment Company",
            },
          },
        },
        {
          name: "descriptionAr",
          type: "textarea",
          label: { ar: "الوصف الافتراضي بالعربية", en: "Default description (Arabic)" },
          admin: {
            placeholder: {
              ar: "اكتب وصف الموقع بالعربية.",
              en: "Enter the default Arabic site description.",
            },
            rows: 4,
          },
        },
        {
          name: "descriptionEn",
          type: "textarea",
          label: { ar: "الوصف الافتراضي بالإنجليزية", en: "Default description (English)" },
          admin: {
            placeholder: {
              ar: "Enter the default English site description.",
              en: "Enter the default English site description.",
            },
            rows: 4,
          },
        },
        {
          name: "keywordsAr",
          type: "textarea",
          label: { ar: "الكلمات المفتاحية بالعربية", en: "Keywords (Arabic)" },
          admin: {
            placeholder: {
              ar: "الاستقدام، العمالة المنزلية، شركة رازان",
              en: "Enter Arabic keywords separated by commas",
            },
            rows: 3,
          },
        },
        {
          name: "keywordsEn",
          type: "textarea",
          label: { ar: "الكلمات المفتاحية بالإنجليزية", en: "Keywords (English)" },
          admin: {
            placeholder: {
              ar: "Enter English keywords separated by commas",
              en: "recruitment, domestic workers, Razan Company",
            },
            rows: 3,
          },
        },
        {
          name: "canonicalUrl",
          type: "text",
          label: { ar: "الرابط الأساسي للصفحة الرئيسية", en: "Homepage canonical URL" },
          admin: {
            description: {
              ar: "اختياري. يطبق على الصفحة الرئيسية فقط؛ اتركه فارغًا لاستخدام الرابط التلقائي.",
              en: "Optional. Applies to the homepage only; leave blank to use its automatic URL.",
            },
            placeholder: {
              ar: "https://example.com/ar",
              en: "https://example.com/en",
            },
          },
          validate: (value) => {
            if (!value) return true;
            try {
              return ["http:", "https:"].includes(new URL(value).protocol) ||
                "Enter a valid http or https URL.";
            } catch {
              return "Enter a valid http or https URL.";
            }
          },
        },
        {
          name: "ogImage",
          type: "text",
          label: { ar: "رابط صورة المشاركة", en: "Social sharing image URL" },
          admin: {
            description: {
              ar: "رابط صورة Open Graph. يقبل رابطًا كاملًا أو مسارًا يبدأ بـ /.",
              en: "Open Graph image URL. Use an absolute URL or a path starting with /.",
            },
            placeholder: {
              ar: "https://example.com/images/share.jpg",
              en: "https://example.com/images/share.jpg",
            },
          },
          validate: (value) =>
            !value ||
            value.startsWith("/") ||
            /^https?:\/\//i.test(value) ||
            "Enter an absolute http(s) URL or a path starting with /.",
        },
        {
          name: "schemaMarkup",
          type: "textarea",
          label: { ar: "بيانات Schema بصيغة JSON", en: "Schema markup (JSON)" },
          admin: {
            description: {
              ar: "أدخل JSON صالحًا مثل بيانات Organization. سيُعرض كـ JSON-LD في صفحات الموقع.",
              en: "Enter valid JSON such as Organization data. It will be rendered as JSON-LD site-wide.",
            },
            placeholder: {
              ar: "{\"@context\":\"https://schema.org\",\"@type\":\"Organization\",\"name\":\"شركة رازان\"}",
              en: "{\"@context\":\"https://schema.org\",\"@type\":\"Organization\",\"name\":\"Razan Company\"}",
            },
            rows: 8,
          },
          validate: (value) => {
            if (!value) return true;
            try {
              JSON.parse(value);
              return true;
            } catch {
              return "Enter valid JSON.";
            }
          },
        },
        {
          name: "headCode",
          type: "textarea",
          label: { ar: "كود JavaScript داخل head", en: "JavaScript code in head" },
          access: { update: ({ req }) => req.user?.role === "admin" },
          admin: {
            description: {
              ar: "كود JavaScript فقط دون وسوم <script>. يُنفذ قبل تفاعل الصفحة. متاح للمدير فقط.",
              en: "JavaScript only, without <script> tags. Runs before page interaction. Admin only.",
            },
            rows: 8,
          },
        },
        {
          name: "bodyCode",
          type: "textarea",
          label: { ar: "كود JavaScript داخل body", en: "JavaScript code in body" },
          access: { update: ({ req }) => req.user?.role === "admin" },
          admin: {
            description: {
              ar: "كود JavaScript فقط دون وسوم <script>. يُنفذ بعد تحميل الصفحة. متاح للمدير فقط.",
              en: "JavaScript only, without <script> tags. Runs after page load. Admin only.",
            },
            rows: 8,
          },
        },
        {
          name: "indexable",
          type: "checkbox",
          defaultValue: true,
          label: { ar: "السماح بفهرسة الموقع", en: "Allow search indexing" },
          admin: {
            description: {
              ar: "عند الإيقاف، يُطلب من محركات البحث عدم فهرسة صفحات الموقع.",
              en: "When disabled, search engines are asked not to index the site.",
            },
          },
        },
        {
          name: "pageSeo",
          type: "array",
          label: { ar: "SEO صفحات الموقع", en: "Website page SEO" },
          labels: {
            singular: { ar: "صفحة", en: "Page" },
            plural: { ar: "إعدادات الصفحات", en: "Page settings" },
          },
          admin: {
            description: {
              ar: "أضف إعدادات مستقلة لكل صفحة. اترك الحقول فارغة لاستخدام القيم الافتراضية.",
              en: "Set independent metadata per page. Leave fields blank to use defaults.",
            },
          },
          fields: [
            {
              name: "pageKey",
              type: "select",
              required: true,
              options: seoPageKeys,
              label: { ar: "الصفحة", en: "Page" },
            },
            ...createSeoFields(),
          ],
        },
        {
          name: "defaultTitle",
          type: "text",
          localized: true,
          label: { ar: "العنوان الافتراضي", en: "Default title" },
          admin: { hidden: true },
        },
        {
          name: "titleTemplate",
          type: "text",
          localized: true,
          label: { ar: "قالب العنوان", en: "Title template" },
          admin: {
            description: {
              ar: "استخدم %s مكان عنوان الصفحة، مثال: %s | شركة رازان.",
              en: "Use %s for the page title, e.g. %s | Razan Company.",
            },
            placeholder: {
              ar: "%s | شركة رازان",
              en: "%s | Razan Company",
            },
          },
          validate: (value) =>
            !value || value.includes("%s") || "Include %s in the title template.",
        },
        {
          name: "defaultDescription",
          type: "textarea",
          localized: true,
          label: { ar: "الوصف الافتراضي", en: "Default description" },
          admin: { hidden: true },
        },
        {
          name: "keywords",
          type: "textarea",
          localized: true,
          label: { ar: "الكلمات المفتاحية", en: "Keywords" },
          admin: { hidden: true },
        },
        {
          name: "socialImage",
          type: "upload",
          relationTo: "media",
          label: { ar: "صورة المشاركة الافتراضية", en: "Default social image" },
          admin: { hidden: true },
          filterOptions: {
            mimeType: { contains: "image/" },
          },
        },
        {
          name: "allowIndexing",
          type: "checkbox",
          defaultValue: true,
          label: { ar: "السماح بفهرسة الموقع", en: "Allow search indexing" },
          admin: { hidden: true },
        },
        {
          name: "allowFollowing",
          type: "checkbox",
          defaultValue: true,
          label: { ar: "السماح بتتبع الروابط", en: "Allow link following" },
          admin: {
            description: {
              ar: "عند إيقافه، تطلب إعدادات SEO من محركات البحث عدم تتبع الروابط.",
              en: "When disabled, SEO metadata asks search engines not to follow links.",
            },
          },
        },
        {
          name: "googleSiteVerification",
          type: "text",
          label: { ar: "رمز التحقق من Google", en: "Google verification token" },
          admin: {
            placeholder: {
              ar: "الصق رمز التحقق من Google",
              en: "Paste the Google verification token",
            },
          },
        },
        {
          name: "bingSiteVerification",
          type: "text",
          label: { ar: "رمز التحقق من Bing", en: "Bing verification token" },
          admin: {
            placeholder: {
              ar: "الصق رمز التحقق من Bing",
              en: "Paste the Bing verification token",
            },
          },
        },
      ],
    },
    {
      slug: "footer",
      label: { ar: "الفوتر", en: "Footer" },
      access: {
        read: () => true,
        update: ({ req }) => ["admin", "editor"].includes(req.user?.role),
      },
      fields: [
        {
          name: "isPublished",
          type: "checkbox",
          label: { ar: "عرض الفوتر", en: "Show footer" },
          defaultValue: true,
        },
        {
          name: "email",
          type: "email",
          admin: { hidden: true },
        },
        {
          name: "addressAr",
          type: "text",
          admin: { hidden: true },
        },
        {
          name: "addressEn",
          type: "text",
          admin: { hidden: true },
        },
        {
          name: "workingHoursAr",
          type: "text",
          admin: { hidden: true },
        },
        {
          name: "workingHoursEn",
          type: "text",
          admin: { hidden: true },
        },
        {
          type: "tabs",
          tabs: [
            {
              label: { ar: "التواصل الاجتماعي والسياسات", en: "Social media and policies" },
              fields: [
                {
                  name: "socialLinks",
                  type: "array",
                  label: { ar: "روابط التواصل الاجتماعي", en: "Social media links" },
                  labels: {
                    singular: { ar: "منصة", en: "Platform" },
                    plural: { ar: "منصات", en: "Platforms" },
                  },
                  fields: [
                    {
                      name: "platform",
                      type: "select",
                      required: true,
                      options: [
                        "facebook",
                        "twitter",
                        "instagram",
                        "linkedin",
                        "youtube",
                        "whatsapp",
                        "tiktok",
                        "snapchat",
                      ],
                      label: { ar: "المنصة", en: "Platform" },
                    },
                    { name: "url", type: "text", required: true, label: { ar: "الرابط", en: "URL" }, admin: { placeholder: { ar: "https://...", en: "https://..." } } },
                  ],
                },
                {
                  name: "privacyPolicyAr",
                  type: "richText",
                  label: { ar: "سياسة الخصوصية بالعربية", en: "Privacy policy (Arabic)" },
                },
                {
                  name: "privacyPolicyEn",
                  type: "richText",
                  label: { ar: "سياسة الخصوصية بالإنجليزية", en: "Privacy policy (English)" },
                },
                {
                  name: "termsAr",
                  type: "text",
                  admin: {
                    hidden: true,
                  },
                },
                {
                  name: "termsEn",
                  type: "text",
                  admin: {
                    hidden: true,
                  },
                },
                {
                  name: "termsContentAr",
                  type: "richText",
                  label: { ar: "الشروط والأحكام بالعربية", en: "Terms and conditions (Arabic)" },
                },
                {
                  name: "termsContentEn",
                  type: "richText",
                  label: { ar: "الشروط والأحكام بالإنجليزية", en: "Terms and conditions (English)" },
                },
                { name: "copyrightAr", type: "text", label: { ar: "نص حقوق النشر بالعربية", en: "Copyright text (Arabic)" }, admin: { placeholder: { ar: "جميع الحقوق محفوظة © شركة رازان للاستقدام", en: "All rights reserved © Razan Recruitment Company" } } },
                { name: "copyrightEn", type: "text", label: { ar: "نص حقوق النشر بالإنجليزية", en: "Copyright text (English)" }, admin: { placeholder: { ar: "All rights reserved © Razan Recruitment Company", en: "All rights reserved © Razan Recruitment Company" } } },
              ],
            },
          ],
        },
      ],
    },
    {
      slug: "solutions-section",
      label: { ar: "اختيارات قسم الحلول", en: "Solutions section selections" },
      admin: { hidden: true },
      access: {
        read: () => true,
        update: ({ req }) => ["admin", "editor"].includes(req.user?.role),
      },
      fields: [
        {
          name: "services",
          type: "relationship",
          relationTo: "services",
          hasMany: true,
          label: { ar: "الخدمات المعروضة كحلول", en: "Services shown as solutions" },
          admin: {
            description: {
              ar: "اختر الخدمات المنشورة التي ستظهر في بطاقات قسم الحلول. ترتيب الاختيار هو ترتيب العرض.",
              en: "Choose published services to show as solution cards. The selection order is the display order.",
            },
          },
        },
        { name: "titleAr", type: "text", admin: { hidden: true } },
        { name: "titleEn", type: "text", admin: { hidden: true } },
        { name: "descriptionAr", type: "textarea", admin: { hidden: true } },
        { name: "descriptionEn", type: "textarea", admin: { hidden: true } },
        { name: "cardsLabelAr", type: "text", admin: { hidden: true } },
        { name: "cardsLabelEn", type: "text", admin: { hidden: true } },
        { name: "primaryCtaAr", type: "text", admin: { hidden: true } },
        { name: "primaryCtaEn", type: "text", admin: { hidden: true } },
        { name: "primaryCtaHref", type: "text", admin: { hidden: true } },
        { name: "secondaryCtaAr", type: "text", admin: { hidden: true } },
        { name: "secondaryCtaEn", type: "text", admin: { hidden: true } },
        { name: "secondaryCtaHref", type: "text", admin: { hidden: true } },
        { name: "cardCtaAr", type: "text", admin: { hidden: true } },
        { name: "cardCtaEn", type: "text", admin: { hidden: true } },
        { name: "cardCtaHref", type: "text", admin: { hidden: true } },
      ],
    },
  ],

  plugins: [
    vercelBlobStorage({
      enabled: true,
      collections: {
        media: true,
        comments: true,
      },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
  secret: process.env.PAYLOAD_SECRET || "",

  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || "",
    },
  }),
  admin: {
    meta: {
      title: "Razan Dashboard",
      titleSuffix: "",
      icons: [
        {
          rel: "icon",
          type: "image/svg+xml",
          url: "/nav/logo.png",
        },
      ],
    },
    avatar: {
      Component: "./components/admin/AccountAvatar.jsx#AccountAvatar",
    },
    components: {
      afterNavLinks: [
        "./components/admin/ContactMessagesNotification.jsx#ContactMessagesNotification",
      ],
      graphics: {
        Logo: "./components/admin/logo.jsx#Logo",
        Icon: "/components/admin/Icon.jsx#Icon",
      },
    },
  },
  sharp,
});
