
"use client";

import Link from "next/link";
import "./about.css";

const features = [
  {
    icon: "◎",
    number: "01",
    title: "اكتشاف الاهتمامات",
    description:
      "اكتشف اهتماماتك وميولك من خلال مجموعة من الأسئلة المصممة لمساعدتك على فهم نفسك بشكل أفضل.",
  },
  {
    icon: "✧",
    number: "02",
    title: "تحليل القدرات والميول",
    description:
      "حلّل إجاباتك وتعرّف على المجالات التي تتوافق مع اهتماماتك وطريقة تفكيرك.",
  },
  {
    icon: "🎓",
    number: "03",
    title: "استكشاف الكليات والتخصصات",
    description:
      "تعرّف على الكليات والتخصصات المرتبطة بالمسارات المختلفة، واستكشف المعلومات المتاحة عنها.",
  },
  {
    icon: "🤖",
    number: "04",
    title: "المساعد الذكي",
    description:
      "تحدث مع مساعد الذكاء الاصطناعي واسأله عن الكليات والتخصصات والمسارات المهنية.",
  },
  {
    icon: "🚀",
    number: "05",
    title: "استكشاف المسارات المهنية",
    description:
      "اكتشف مجالات العمل المستقبلية المرتبطة بالتخصصات وتعرّف على الفرص المهنية المختلفة.",
  },
  {
    icon: "✦",
    number: "06",
    title: "بناء رؤية مستقبلية",
    description:
      "استخدم المعلومات والنتائج التي حصلت عليها لتكوين رؤية أوضح عن اختياراتك التعليمية والمهنية.",
  },
];

const paths = [
  {
    icon: "⚕",
    title: "الطب وعلوم الحياة",
    description: "استكشف المجالات الصحية والعلمية وعلوم الحياة.",
  },
  {
    icon: "⚙",
    title: "الهندسة وعلوم الحاسب",
    description: "اكتشف عالم التكنولوجيا والهندسة والبرمجة.",
  },
  {
    icon: "▥",
    title: "الأعمال",
    description: "تعرّف على الإدارة والمحاسبة وريادة الأعمال.",
  },
  {
    icon: "✎",
    title: "الآداب والفنون",
    description: "استكشف اللغات والفنون والعلوم الإنسانية.",
  },
];

const journey = [
  ["01", "ابدأ باكتشاف نفسك", "أجب عن أسئلة اختبار الميول والاهتمامات."],
  ["02", "تعرّف على نتيجتك", "اطّلع على المسار والمادة الاختيارية المقترحة."],
  ["03", "استكشف اختياراتك", "تعرّف على الكليات والتخصصات المتاحة في المنصة."],
  ["04", "اسأل المساعد الذكي", "احصل على توضيحات إضافية حول مستقبلك الدراسي."],
];

export default function AboutPage() {
  return (
    <main className="about-page" dir="rtl">
     

      <nav className="about-nav">
        <Link href="/" className="about-brand" dir="ltr">
          <span>✧</span>
          AI Career Navigator
        </Link>

        <Link href="/" className="about-back">
          ← العودة للرئيسية
        </Link>
      </nav>

      <section className="about-hero">
        <div className="about-eyebrow">
          ✦ اكتشف. تعلّم. اختر مستقبلك.
        </div>

        <h1>
          تعرّف على
          <br />
          <span>AI Career Navigator</span>
        </h1>

        <p>
          رحلتك لاكتشاف مستقبلك تبدأ من هنا.
          منصة متخصصة تساعدك على فهم اهتماماتك،
          واستكشاف الكليات والتخصصات والمسارات المهنية،
          واتخاذ قرارات أكثر وعيًا بشأن مستقبلك ومزودة بمساعدك الذكى لخدمتك .
        </p>


      </section>

      <section className="about-section">
        <div className="about-heading">
          <small>OUR FEATURES</small>
          <h2>ماذا تقدم لك المنصة؟</h2>
          <p>
            مجموعة من الأدوات التي تساعدك في استكشاف خياراتك
            التعليمية والمهنية في مكان واحد.
          </p>
        </div>

        <div className="about-features">
          {features.map((feature) => (
            <article className="about-card" key={feature.number}>
              <div className="about-card-top">
                <div className="about-card-icon">{feature.icon}</div>
                <span className="about-card-number">{feature.number}</span>
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section about-paths">
        <div className="about-heading">
          <small>EXPLORE YOUR OPTIONS</small>
          <h2>المسارات التي يمكنك استكشافها</h2>
          <p>
            استكشف المجالات الرئيسية المتاحة داخل المنصة.
          </p>
        </div>

        <div className="about-path-grid">
          {paths.map((path) => (
            <article className="about-path-card" key={path.title}>
              <span>{path.icon}</span>
              <h3>{path.title}</h3>
              <p>{path.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section">
        <div className="about-heading">
          <small>HOW IT WORKS</small>
          <h2>كيف تستخدم المنصة؟</h2>
          <p>
            أربع خطوات بسيطة تساعدك على بدء رحلتك.
          </p>
        </div>

        <div className="about-steps">
          {journey.map(([number, title, description]) => (
            <article className="about-step" key={number}>
              <div className="about-step-number">{number}</div>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-final">
        <h2>مستقبلك يبدأ بخطوة.</h2>
        <p>
          اكتشف اهتماماتك، تعرّف على اختياراتك،
          وابدأ في رسم طريقك بنفسك.
        </p>

        <Link href="/?startQuiz=1" className="about-primary">
          ابدأ رحلتك الآن ←
        </Link>
      </section>

      <footer className="about-footer">
        <span dir="ltr">AI Career Navigator © 2026</span>
        <span dir="ltr">By Eriny Emad</span>
        <span>اكتشف. تعلّم. اختر مستقبلك.</span>
      </footer>
    </main>
  );
}
