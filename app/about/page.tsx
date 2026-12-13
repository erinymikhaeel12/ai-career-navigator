
"use client";

import Link from "next/link";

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
      <style jsx global>{`
        .about-page {
          min-height: 100vh;
          background: #031329;
          color: #fff;
          font-family: "Cairo", sans-serif;
          overflow: hidden;
        }

        .about-page * {
          box-sizing: border-box;
        }

        .about-nav {
          min-height: 85px;
          padding: 18px 8%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255,255,255,.08);
        }

        .about-brand {
          color: white;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 19px;
          font-weight: 800;
          line-height: 1.2;
        }

        .about-brand span {
          color: #16d9f5;
          font-size: 30px;
        }

        .about-back {
          color: #d5e6f8;
          text-decoration: none;
          border: 1px solid rgba(255,255,255,.16);
          padding: 10px 20px;
          border-radius: 12px;
          transition: .3s;
        }

        .about-back:hover {
          background: #087bfa;
          border-color: #087bfa;
        }

        .about-hero {
          padding: 100px 8% 110px;
          text-align: center;
          position: relative;
          background:
            radial-gradient(circle at 50% 20%, rgba(8,123,250,.22), transparent 48%),
            linear-gradient(180deg, #061b37, #031329);
        }

        .about-eyebrow {
          display: inline-block;
          padding: 9px 18px;
          color: #16d9f5;
          border: 1px solid rgba(22,217,245,.3);
          background: rgba(22,217,245,.06);
          border-radius: 30px;
          font-size: 13px;
          letter-spacing: 1px;
          margin-bottom: 25px;
        }

        .about-hero h1 {
          font-size: clamp(25px, 6vw, 64px);
          line-height: 1.5;
          margin: 0 auto 20px;
          font-weight: 900;
        }

        .about-hero h1 span {
          color: #16d9f5;
        }

        .about-hero p {
          max-width: 750px;
          margin: auto;
          color: #b6c8dc;
          font-size: 17px;
          line-height: 2.1;
        }

        .about-primary {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          margin-top: 35px;
          padding: 15px 32px;
          color: white;
          text-decoration: none;
          background: linear-gradient(110deg, #087bfa, #16bfe8);
          border-radius: 12px;
          font-weight: 800;
          box-shadow: 0 10px 35px rgba(8,123,250,.2);
          transition: .3s;
        }

        .about-primary:hover {
          transform: translateY(-4px);
          box-shadow: 0 15px 40px rgba(8,123,250,.35);
        }

        .about-section {
          padding: 35px 8%;
        }

        .about-heading {
          text-align: center;
          margin-bottom: 48px;
        }

        .about-heading small {
          color: #16d9f5;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .about-heading h2 {
          font-size: clamp(27px, 4vw, 39px);
          margin: 12px 0;
        }

        .about-heading p {
          color: #9fb4cc;
          line-height: 2;
          max-width: 650px;
          margin: auto;
        }

        .about-features {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }

        .about-card {
          padding: 30px 25px;
          background: linear-gradient(145deg, #0b2342, #071a32);
          border: 1px solid rgba(255,255,255,.08);
          border-radius: 19px;
          transition: .3s;
        }

        .about-card:hover {
          transform: translateY(-6px);
          border-color: rgba(22,217,245,.4);
        }

        .about-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .about-card-icon {
          width: 55px;
          height: 55px;
          display: grid;
          place-items: center;
          border-radius: 15px;
          background: rgba(8,123,250,.14);
          color: #16d9f5;
          font-size: 27px;
        }

        .about-card-number {
          color: #57718e;
          font-size: 14px;
          font-weight: 800;
        }

        .about-card h3 {
          font-size: 20px;
          margin: 0 0 12px;
        }

        .about-card p {
          color: #a9bad0;
          font-size: 14px;
          line-height: 2;
          margin: 0;
        }

        .about-paths {
          background: #061a32;
        }

        .about-path-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
        }

        .about-path-card {
          text-align: center;
          padding: 30px 17px;
          background: #0b2342;
          border: 1px solid rgba(255,255,255,.07);
          border-radius: 17px;
        }

        .about-path-card span {
          font-size: 35px;
          color: #16d9f5;
        }

        .about-path-card h3 {
          font-size: 17px;
          margin: 15px 0 8px;
        }

        .about-path-card p {
          font-size: 13px;
          line-height: 1.9;
          color: #9fb4cc;
        }

        .about-steps {
          max-width: 850px;
          margin: auto;
          display: grid;
          gap: 17px;
        }

        .about-step {
          display: flex;
          align-items: center;
          gap: 23px;
          padding: 22px;
          background: #0b2342;
          border: 1px solid rgba(255,255,255,.07);
          border-radius: 16px;
        }

        .about-step-number {
          flex-shrink: 0;
          width: 52px;
          height: 52px;
          display: grid;
          place-items: center;
          color: #16d9f5;
          background: rgba(8,123,250,.14);
          border-radius: 14px;
          font-weight: 900;
        }

        .about-step h3 {
          margin: 0 0 5px;
          font-size: 17px;
        }

        .about-step p {
          color: #9fb4cc;
          margin: 0;
          font-size: 14px;
          line-height: 1.8;
        }

        .about-final {
          margin: 25px 8% 85px;
          padding: 70px 25px;
          text-align: center;
          border: 1px solid rgba(22,217,245,.2);
          border-radius: 24px;
          background:
            radial-gradient(circle at 50% 0%, rgba(8,123,250,.22), transparent 65%),
            #071b34;
        }

        .about-final h2 {
          font-size: clamp(25px, 4vw, 37px);
          margin: 0 0 15px;
        }

        .about-final p {
          color: #a9bad0;
          line-height: 2;
        }

        .about-footer {
          padding: 25px 8%;
          display: flex;
          justify-content: space-between;
          gap: 15px;
          flex-wrap: wrap;
          border-top: 1px solid rgba(255,255,255,.08);
          color: #91a7c1;
          font-size: 13px;
        }

        @media (max-width: 900px) {
          .about-features {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .about-path-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .about-nav {
            padding: 15px 5%;
          }

          .about-hero {
            padding: 75px 6%;
          }

          .about-section {
            padding: 65px 6%;
          }

          .about-features,
          .about-path-grid {
            grid-template-columns: 1fr;
          }

          .about-step {
            align-items: flex-start;
            gap: 14px;
          }

          .about-final {
            margin: 15px 5% 60px;
          }

          .about-footer {
            justify-content: center;
            text-align: center;
          }
        }
      `}</style>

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
