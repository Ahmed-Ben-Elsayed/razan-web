import { ArticleContent } from "../../../../../components/layout/Blog/ArticleContent";
import { ArticleHero } from "../../../../../components/layout/Blog/ArticleHero";
import { getTranslations } from "next-intl/server";
import { FAQ } from "../../../../../components/layout/FAQ/FAQ";
import { Blog } from "../../../../../components/layout/Blog/Blog";

const articles = {
  ar: {
  title: "الدليل الشامل لاستقدام العمالة المنزلية: كل ما تحتاج معرفته",
  image: "/blogs/2.svg",
  date: "19 مايو 2025",
  readTime: "10 دقائق قراءة",
  categoryLabel: "أدلة الاستقدام",
  intro:
    "يساعدك استقدام عمالة منزلية مؤهلة على إدارة شؤون المنزل براحة أكبر. في هذا الدليل نستعرض خطوات الاختيار والتعاقد والاستقدام، لتبدأ رحلة واضحة وميسرة.",
  sections: [
    {
      title: "لماذا تختار عمالة منزلية مؤهلة؟",
      body: "اختيار المرشح المناسب يمنح الأسرة دعمًا يوميًا موثوقًا، ويساعد على تنظيم المسؤوليات المنزلية بما يتناسب مع احتياجات كل أسرة.",
      points: [
        "خبرة عملية في المهام المطلوبة.",
        "الالتزام بالتعليمات واحترام خصوصية الأسرة.",
        "توفير الوقت والجهد في الأعمال اليومية.",
      ],
    },
    {
      title: "خطوات الاستقدام من الاختيار حتى الوصول",
      body: "تبدأ الرحلة بتحديد احتياج الأسرة والمهنة المطلوبة، ثم مراجعة السير الذاتية واختيار المرشح المناسب قبل استكمال التعاقد والإجراءات الرسمية.",
      points: [
        "حدد المهام والخبرة التي تبحث عنها.",
        "راجع بيانات المرشح وأجرِ مقابلة للتأكد من التوافق.",
        "اطلع على العقد والتكاليف والإجراءات قبل الموافقة.",
      ],
    },
    {
      title: "كيف تختار المرشح المناسب؟",
      body: "قارن خبرة المرشح ومهاراته بالمهام اليومية، وناقش التوقعات بوضوح. يساعد التواصل المبكر على بناء تفاهم جيد منذ البداية.",
      points: [
        "اختر المهارات بحسب طبيعة العمل في المنزل.",
        "استفسر عن الخبرات السابقة والتدريب.",
        "اتفق على المسؤوليات وأسلوب التواصل.",
      ],
    },
    {
      title: "المدة والتكلفة: ما الذي يجب معرفته؟",
      body: "تختلف مدة وتكلفة الاستقدام حسب الدولة والمهنة والإجراءات المطلوبة. اطلب تفاصيل واضحة ومحدثة قبل تقديم الطلب، وتابع مراحل المعاملة مع مكتب الاستقدام.",
    },
  ],
  conclusion:
    "اختيار العمالة المناسبة يبدأ بتحديد احتياجات الأسرة ومعرفة خطوات الاستقدام. جهّز أسئلتك وراجع تفاصيل العرض والعقد قبل البدء.",
  },
  en: {
    title: "The complete guide to hiring domestic workers: everything you need to know",
    image: "/blogs/2.svg",
    date: "May 19, 2025",
    readTime: "10 min read",
    categoryLabel: "Recruitment guides",
    intro: "Hiring qualified domestic staff can make everyday life at home easier. This guide walks you through choosing a candidate, contracting, and recruitment so you can begin with clarity.",
    sections: [
      { title: "Why choose qualified domestic staff?", body: "The right candidate provides reliable day-to-day support and helps organize household responsibilities around your family's needs.", points: ["Practical experience in the required tasks.", "Respect for instructions and family privacy.", "More time for the family by sharing daily work."] },
      { title: "Recruitment steps, from selection to arrival", body: "Start by identifying your household's needs and the role, then review profiles and select a suitable candidate before completing the contract and official procedures.", points: ["Define the duties and experience you need.", "Review the candidate's profile and discuss suitability.", "Understand the contract, costs, and process before proceeding."] },
      { title: "How to choose the right candidate", body: "Compare the candidate's experience and skills with the daily responsibilities, and discuss expectations clearly to establish a good understanding from the start.", points: ["Match skills to the work required at home.", "Ask about previous experience and training.", "Agree on responsibilities and communication."] },
      { title: "Timeline and cost: what to know", body: "Recruitment timelines and costs vary by country, role, and required procedures. Ask for clear, current details before submitting a request and follow up with your recruitment office." },
    ],
    conclusion: "A successful recruitment process starts with understanding your family's needs and the steps involved. Prepare your questions and review the offer and contract before proceeding.",
  },
};

const content = {
  breadcrumbLabel: "مسار المقال",
  blogLabel: "المدونة",
  categoryPrefix: "التصنيف",
  shareLabel: "شارك المقال مع أصدقائك",
  introduction: "مقدمة",
  conclusion: "خاتمة",
  tocTitle: "في هذا المقال",
  ctaTitle: "هل أنت جاهز لاختيار عمالتك؟",
  ctaDescription:
    "تصفح السير الذاتية المتاحة، أو تواصل معنا لمساعدتك على اختيار ما يناسب احتياجاتك.",
  ctaButton: "تصفح السير الذاتية",
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const article = articles[locale] ?? articles.ar;
  return { title: article.title, description: article.intro };
}

export default async function BlogArticlePage({ params }) {
  const { locale } = await params;
  const article = articles[locale] ?? articles.ar;
  const t = await getTranslations("Blog.articleUi");
  const faqT = await getTranslations("FAQ");
  const content = {
    breadcrumbLabel: t("breadcrumbLabel"),
    blogLabel: t("blogLabel"),
    categoryPrefix: t("categoryPrefix"),
    shareLabel: t("shareLabel"),
    introduction: t("introduction"),
    conclusion: t("conclusion"),
    tocTitle: t("tocTitle"),
    ctaTitle: t("ctaTitle"),
    ctaDescription: t("ctaDescription"),
    ctaButton: t("ctaButton"),
  };
  const faqContent = {
    title: faqT("title"),
    description: faqT("description"),
    items: faqT.raw("items"),
    ctaTitle: faqT("ctaTitle"),
    ctaDescription: faqT("ctaDescription"),
    ctaButton: faqT("ctaButton"),
  };
  return (
    <main className="flex-1">
      <ArticleHero article={article} content={content} locale={locale} />
      <ArticleContent article={article} content={content} locale={locale} />
            <FAQ locale={locale} content={faqContent} />
            <Blog/>
    </main>
  );
}
