import sharp from "sharp";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { buildConfig } from "payload";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { en } from "payload/i18n/en";
import { razanArabic } from "./payload/i18n/ar.js";
import { createSlug } from "./src/utils/createSlug.js";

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
          name: "phoneCountry",
          type: "text",
          maxLength: 2,
          label: { ar: "رمز الدولة", en: "Country code" },
        },
        {
          name: "service",
          type: "text",
          required: true,
          maxLength: 120,
          label: { ar: "نوع الطلب أو الملاحظة", en: "Request or feedback type" },
        },
        {
          name: "message",
          type: "textarea",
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
      slug: "customers",
      labels: {
        singular: { ar: "موظف", en: "Employee" },
        plural: { ar: "الموظفون", en: "Employees" },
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
        defaultColumns: ["nameAr", "nameEn", "flag", "map", "showInHome", "showInFooter"],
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
          "isFeature",
          "showInHome",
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
          name: "showInHome",
          type: "checkbox",
          defaultValue: false,
          label: { ar: "عرض في الصفحة الرئيسية", en: "Show on homepage" },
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
      ],
    }
  ],

  globals: [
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
                { name: "copyrightAr", type: "text", label: { ar: "نص حقوق النشر بالعربية", en: "Copyright text (Arabic)" }, admin: { placeholder: { ar: "جميع الحقوق محفوظة © مكتب رازان للاستقدام", en: "All rights reserved © Razan Recruitment Office" } } },
                { name: "copyrightEn", type: "text", label: { ar: "نص حقوق النشر بالإنجليزية", en: "Copyright text (English)" }, admin: { placeholder: { ar: "All rights reserved © Razan Recruitment Office", en: "All rights reserved © Razan Recruitment Office" } } },
              ],
            },
          ],
        },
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
