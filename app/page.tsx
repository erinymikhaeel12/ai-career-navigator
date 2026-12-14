
"use client";

import { careerPaths } from "./data/careerData";
import { useEffect, useState } from "react";
import ChatWidget from "./components/ChatWidget";
const steps = [
  {
    number: "01",
    icon: "◎",
    title: "اكتشاف الاهتمامات",
    description: "من أنت؟ وما الذي يثير شغفك؟",
  },
  {
    number: "02",
    icon: "✧",
    title: "تحليل القدرات",
    description: "ما المهارات التي تمتلكها؟",
  },
  {
    number: "03",
    icon: "🎓",
    title: "استكشاف التخصصات",
    description: "ما الخيارات المتاحة أمامك؟",
  },
  {
    number: "04",
    icon: "🚀",
    title: "بناء خطتك المستقبلية",
    description: "كيف تصل إلى هدفك؟",
  },
];

const quizQuestions = [
  {
    question: "لو عندك فرصة تشتغل/ي على مشروع جديد، إيه أكتر حاجة هتجذبك؟",
    options: [
      { text: "فهم جسم الإنسان واكتشاف طرق لتحسين صحته", category: "health|physics" },
      { text: "تصميم جهاز أو نظام تقني وحل مشكلة هندسية", category: "engineering|programming" },
      { text: "تنظيم مشروع وتحليل فرص نجاحه", category: "business|businessAdministration" },
      { text: "فهم سلوك الناس والتعبير عن الأفكار", category: "arts|psychology" },
    ],
  },
  {
    question: "أي نوع من المشكلات تفضل/ين التعامل معه؟",
    options: [
      { text: "مسألة علمية تحتاج إلى فهم قوانين الطبيعة", category: "health|physics" },
      { text: "مشكلة تقنية تحتاج إلى برمجة أو تصميم حل", category: "engineering|programming" },
      { text: "مشكلة تتعلق بالميزانية والحسابات", category: "business|accounting" },
      { text: "مشكلة تتعلق بفهم تصرفات الأشخاص", category: "arts|psychology" },
    ],
  },
  {
    question: "أي مادة تستمتع/ين بفهمها أكثر؟",
    options: [
      { text: "الفيزياء وتفسير الظواهر الطبيعية", category: "health|physics" },
      { text: "البرمجة والتكنولوجيا", category: "engineering|programming" },
      { text: "الإدارة وتنظيم الأعمال", category: "business|businessAdministration" },
      { text: "علم النفس وفهم الشخصية الإنسانية", category: "arts|psychology" },
    ],
  },
  {
    question: "لو طُلب منك تحليل مجموعة من البيانات، أي جانب ستفضل/ين؟",
    options: [
      { text: "استخدامها لفهم الظواهر الصحية والعلمية", category: "health|math" },
      { text: "استخدامها لبناء برنامج أو نظام ذكي", category: "engineering|programming" },
      { text: "استخدامها لفهم الأرباح والتكاليف", category: "business|accounting" },
      { text: "استخدامها لفهم اتجاهات المجتمع", category: "arts|psychology" },
    ],
  },
  {
    question: "أي نشاط عملي يبدو أكثر متعة بالنسبة لك؟",
    options: [
      { text: "تجربة علمية لفهم التفاعلات والظواهر", category: "health|physics" },
      { text: "إنشاء تطبيق أو تجربة تقنية جديدة", category: "engineering|programming" },
      { text: "إدارة مشروع صغير وتخطيط خطواته", category: "business|businessAdministration" },
      { text: "تعلم لغة جديدة والتواصل مع ثقافات مختلفة", category: "arts|secondLanguage" },
    ],
  },
  {
    question: "عندما تواجه/ين تحديًا صعبًا، ما أول شيء تفعله/ينه؟",
    options: [
      { text: "أبحث عن تفسير علمي وأختبر الفرضيات", category: "health|math" },
      { text: "أقسم المشكلة إلى خطوات وأجرب حلولًا تقنية", category: "engineering|programming" },
      { text: "أقارن البدائل وأحسب النتائج والتكاليف", category: "business|accounting" },
      { text: "أحاول فهم وجهات النظر المختلفة", category: "arts|psychology" },
    ],
  },
  {
    question: "أي موضوع تحب/ين القراءة أو مشاهدة محتوى عنه؟",
    options: [
      { text: "الصحة والاكتشافات العلمية", category: "health|physics" },
      { text: "الروبوتات والذكاء الاصطناعي والابتكار", category: "engineering|programming" },
      { text: "الشركات وريادة الأعمال والاقتصاد", category: "business|businessAdministration" },
      { text: "الفنون والثقافات والعلوم الإنسانية", category: "arts|secondLanguage" },
    ],
  },
  {
    question: "أي مهارة تتمني/ن تطويرها بشكل أكبر؟",
    options: [
      { text: "تحليل الظواهر العلمية والكمية", category: "health|math" },
      { text: "كتابة الأكواد وبناء الحلول الذكية", category: "engineering|programming" },
      { text: "إدارة الموارد واتخاذ القرارات المالية", category: "business|accounting" },
      { text: "فهم الآخرين والتواصل معهم", category: "arts|psychology" },
    ],
  },
  {
    question: "لو كنت ضمن فريق، أي دور تفضل/ين؟",
    options: [
      { text: "البحث في الجوانب العلمية للمشروع", category: "health|physics" },
      { text: "تطوير الجانب التقني وتنفيذ الأفكار", category: "engineering|programming" },
      { text: "تنظيم الفريق وتخطيط الموارد", category: "business|businessAdministration" },
      { text: "تقديم الأفكار والتواصل مع الجمهور", category: "arts|secondLanguage" },
    ],
  },
  {
    question: "أي سؤال يثير فضولك أكثر؟",
    options: [
      { text: "كيف تعمل الأنظمة داخل جسم الإنسان؟", category: "health|physics" },
      { text: "كيف يمكن للآلات والبرامج تنفيذ مهام معقدة؟", category: "engineering|programming" },
      { text: "كيف تنمو الشركات وتتخذ قراراتها؟", category: "business|businessAdministration" },
      { text: "لماذا يختلف الناس في أفكارهم وسلوكهم؟", category: "arts|psychology" },
    ],
  },
  {
    question: "أي نوع من المعلومات تفضل/ين التعامل معه؟",
    options: [
      { text: "القياسات والتجارب العلمية", category: "health|physics" },
      { text: "الأكواد والأنظمة الرقمية", category: "engineering|programming" },
      { text: "الأرقام والتقارير المالية", category: "business|accounting" },
      { text: "النصوص واللغات والأفكار", category: "arts|secondLanguage" },
    ],
  },
  {
    question: "لو أردت تعلم شيء جديد، ماذا تختار/ين؟",
    options: [
      { text: "قوانين الفيزياء وتطبيقاتها", category: "health|physics" },
      { text: "تصميم برنامج باستخدام الذكاء الاصطناعي", category: "engineering|programming" },
      { text: "أساسيات المحاسبة وإدارة المال", category: "business|accounting" },
      { text: "لغة جديدة أو مهارات التحليل النفسي", category: "arts|secondLanguage" },
    ],
  },
  {
    question: "ما النتيجة التي تشعرك بالرضا بعد إنجاز مشروع؟",
    options: [
      { text: "الوصول إلى تفسير علمي دقيق", category: "health|math" },
      { text: "إنشاء حل تقني يعمل بنجاح", category: "engineering|programming" },
      { text: "تحقيق أهداف المشروع بكفاءة", category: "business|businessAdministration" },
      { text: "تقديم فكرة مؤثرة أو عمل إبداعي", category: "arts|psychology" },
    ],
  },
  {
    question: "أي تحدٍ تختار/ين لو أتيح لك الاختيار؟",
    options: [
      { text: "حل مسألة تعتمد على القوانين الفيزيائية", category: "health|physics" },
      { text: "ابتكار طريقة برمجية لحل مشكلة", category: "engineering|programming" },
      { text: "إعداد خطة مالية لمشروع", category: "business|accounting" },
      { text: "تحليل موقف اجتماعي وفهم أسبابه", category: "arts|psychology" },
    ],
  },
  {
    question: "أي بيئة عمل تتخيل/ين نفسك فيها؟",
    options: [
      { text: "بيئة علمية أو بحثية", category: "health|physics" },
      { text: "معمل تقني أو فريق تطوير وابتكار", category: "engineering|programming" },
      { text: "شركة أو مؤسسة لإدارة الأعمال", category: "business|businessAdministration" },
      { text: "مؤسسة ثقافية أو تعليمية أو إبداعية", category: "arts|secondLanguage" },
    ],
  },
  {
    question: "لو كان عليك الاختيار بين مهمتين، أيهما أقرب لك؟",
    options: [
      { text: "حل مسائل رياضية وتحليل نتائج علمية", category: "health|math" },
      { text: "كتابة برنامج أو تجربة تقنية", category: "engineering|programming" },
      { text: "مراجعة حسابات وإعداد ميزانية", category: "business|accounting" },
      { text: "تحليل سلوك أو تعلم لغة جديدة", category: "arts|psychology" },
    ],
  },
];
function getShuffledOptions(
  options: (typeof quizQuestions)[number]["options"],
  questionIndex: number
) {
  const shift = questionIndex % options.length;

  return [
    ...options.slice(shift),
    ...options.slice(0, shift),
  ];
}

const pathNames: Record<string, string> = {
  health: "الطب وعلوم الحياة",
  engineering: "الهندسة وعلوم الحاسب",
  business: "الأعمال",
  arts: "الآداب والفنون",
};

const subjectNames: Record<string, Record<string, string>> = {
  health: {
    physics: "الفيزياء",
    math: "الرياضيات",
  },
  engineering: {
    chemistry: "الكيمياء",
    programming: "البرمجة والذكاء الاصطناعي",
  },
  business: {
    accounting: "المحاسبة",
    businessAdministration: "إدارة الأعمال",
  },
  arts: {
    psychology: "علم النفس",
    secondLanguage: "اللغة الأجنبية الثانية",
  },
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [quizFinished, setQuizFinished] = useState(false);
  const [showAllColleges, setShowAllColleges] = useState(false);

  const [activeSubject, setActiveSubject] = useState<string | null>(null);
  const [selectedCollegeName, setSelectedCollegeName] = useState<string | null>(null);
  const [selectedGroupName, setSelectedGroupName] = useState<string | null>(null);
  const [selectedMajorName, setSelectedMajorName] = useState<string | null>(null);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  const selectAnswer = (category: string) => {
    setAnswers((previous) => {
      const updated = [...previous];
      updated[currentQuestion] = category;
      return updated;
    });
  };

  const pathScores: Record<string, number> = {};
  const subjectScores: Record<string, Record<string, number>> = {};

  answers.forEach((answer) => {
    if (!answer) return;

    const [path, subject] = answer.split("|");
    if (!path || !subject) return;

    pathScores[path] = (pathScores[path] || 0) + 1;

    if (!subjectScores[path]) {
      subjectScores[path] = {};
    }

    subjectScores[path][subject] =
      (subjectScores[path][subject] || 0) + 1;
  });

  const sortedResults = Object.entries(pathScores).sort(
    (a, b) => b[1] - a[1]
  );

  const topPath = sortedResults[0]?.[0] || "";
  const topPathName = pathNames[topPath] || "";

  const topSubject =
    topPath && subjectScores[topPath]
      ? Object.entries(subjectScores[topPath]).sort(
          (a, b) => b[1] - a[1]
        )[0]?.[0] || ""
      : "";

  const topSubjectName =
    subjectNames[topPath]?.[topSubject] || topSubject;

  const selectedPathData =
    careerPaths[topPath as keyof typeof careerPaths];

  const subjectEntries = selectedPathData
    ? Object.entries(selectedPathData.subjects)
    : [];

  const currentSubject = activeSubject || topSubject;

  const currentSubjectData = subjectEntries.find(
    ([key]) => key === currentSubject
  )?.[1];

  const currentColleges = currentSubjectData?.colleges || [];

  const visibleColleges = showAllColleges
    ? currentColleges
    : currentColleges.slice(0, 3);

  const selectedCollege = currentColleges.find(
    (college) => college.name === selectedCollegeName
  );

const selectedGroup = selectedCollege?.groups?.find(
  (group) => group.name === selectedGroupName
);

const availableMajors = selectedGroup
  ? selectedGroup.majors
  : selectedCollege?.majors || [];

const selectedMajor = availableMajors.find(
  (major) => major.name === selectedMajorName
);

  // Scroll to the selected college details after they appear on the page.
  useEffect(() => {
    if (!selectedCollegeName) return;

    const scrollTimer = window.setTimeout(() => {
      document
        .getElementById("selected-college-details")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 100);

    return () => window.clearTimeout(scrollTimer);
  }, [selectedCollegeName]);

  const startJourney = () => {
    setQuizStarted(true);
    setQuizFinished(false);
    setCurrentQuestion(0);
    setAnswers([]);
    setShowAllColleges(false);
    setActiveSubject(null);
setSelectedCollegeName(null);
setSelectedGroupName(null);
setSelectedMajorName(null);
    setMenuOpen(false);

    setTimeout(() => {
      const quiz = document.getElementById("quiz");

      if (quiz) {
        const position =
          quiz.getBoundingClientRect().top + window.scrollY - 20;

        window.scrollTo({
          top: position,
          behavior: "smooth",
        });
      }
    }, 200);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (params.get("startQuiz") === "1") {
      startJourney();
      window.history.replaceState({}, "", "/");
    }
  }, []);

  const nextQuestion = () => {
    if (!answers[currentQuestion]) return;

    if (currentQuestion === quizQuestions.length - 1) {
      setQuizFinished(true);
      setActiveSubject(null);
      setSelectedCollegeName(null);
      setSelectedGroupName(null);
      setSelectedMajorName(null);
    } else {
      setCurrentQuestion((previous) => previous + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((previous) => previous - 1);
    }
  };

  const restartQuiz = () => {
    setAnswers([]);
    setCurrentQuestion(0);
    setQuizFinished(false);
    setShowAllColleges(false);
    setActiveSubject(null);
    setSelectedCollegeName(null);
    setSelectedGroupName(null);
    setSelectedMajorName(null);
    setQuizStarted(true);
  };

  const chooseSubject = (subject: string) => {
    setActiveSubject(subject);
    setShowAllColleges(false);
    setSelectedCollegeName(null);
    setSelectedGroupName(null);
    setSelectedMajorName(null);
  };

  const scrollToQuiz = () => {
    document.getElementById("quiz")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main className="career-site" dir="rtl">
      <nav className="navbar">
        <a href="#home" className="brand" dir="ltr">
          <span className="brand-icon">✧</span>
          <span>
            AI Career
            <br />
            Navigator
          </span>
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="فتح القائمة"
        >
          ☰
        </button>

        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>الرئيسية</a>
          <a href="/about" onClick={() => setMenuOpen(false)}>عن المنصة</a>
          <a href="#paths" onClick={() => setMenuOpen(false)}>المسارات المهنية</a>
          <a
            href="#chat"
            onClick={(event) => {
              event.preventDefault();
              setMenuOpen(false);
              setChatOpen(true);
            }}
          >
            الأسئلة الشائعة
          </a>
        </div>

        <button className="nav-cta" onClick={startJourney}>
          ابدأ الآن <span>←</span>
        </button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-visual">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="glow glow-one" />
          <div className="glow glow-two" />
          <div className="floating-icon cap">🎓</div>
          <div className="floating-icon robot">✧</div>
          <div className="floating-icon book">📖</div>
          <div className="floating-icon laptop">💻</div>
          <div className="floating-icon science">⚗</div>
          <div className="floating-icon gear">⚙</div>

          <div className="student-photo">
            <img src="/girl.png" alt="Student" />
          </div>
        </div>

        <div className="visual-label">
          <span className="pulse-dot" />
          YOUR FUTURE STARTS HERE
        </div>

        <div className="hero-content">
          <div className="eyebrow">
            <span>✦</span>
            مستقبلك يبدأ بقرار واعٍ
            <span>✦</span>
          </div>

          <h1>
            اكتشف مستقبلك،
            <br />
            <span>بطريقتك أنت.</span>
          </h1>

          <p className="hero-description">
            لا تجعل مجموعك وحده يحدد مستقبلك.
            اكتشف اهتماماتك وقدراتك، واستكشف التخصصات
            الجامعية والمسارات المهنية التي تناسبك
            بمساعدة الذكاء الاصطناعي.
          </p>

          <div className="hero-actions">
            <button className="primary-btn" onClick={startJourney}>
              اكتشف مسارك <span>←</span>
            </button>

<a href="/about" className="secondary-btn">
  <span>▷</span> تعرف على المنصة
</a>
          </div>
        </div>
      </section>

      <section className="features-strip" id="about">
        <div className="feature">
          <span className="feature-icon">∞</span>
          <div>
            <h3>فرص لا محدودة</h3>
            <p>لاستكشاف مستقبلك</p>
          </div>
        </div>

        <div className="feature">
          <span className="feature-icon">▥</span>
          <div>
            <h3>رؤية شاملة</h3>
            <p>لخياراتك المستقبلية</p>
          </div>
        </div>

        <div className="feature">
          <span className="feature-icon">✧</span>
          <div>
            <h3>تحليل ذكي</h3>
            <p>مخصص لاهتماماتك</p>
          </div>
        </div>
      </section>

      {quizStarted && (
        <section className="quiz-section" id="quiz">
          <div className="quiz-container">
            {!quizFinished ? (
              <>
                <p className="quiz-label">اكتشف اهتماماتك</p>

                <div className="quiz-progress">
                  <div
                    className="quiz-progress-fill"
                    style={{
                      width: `${
                        ((currentQuestion + 1) / quizQuestions.length) * 100
                      }%`,
                    }}
                  />
                </div>

                <p className="quiz-count">
                  السؤال {currentQuestion + 1} من {quizQuestions.length}
                </p>

                <h2>{quizQuestions[currentQuestion].question}</h2>

<div className="quiz-options" >                
    {getShuffledOptions(
  quizQuestions[currentQuestion].options,
  currentQuestion
).map((option) => (
                    <button
                      key={option.category}
                      className={`quiz-option ${
                        answers[currentQuestion] === option.category
                          ? "selected"
                          : ""
                      }`}
                      onClick={() => selectAnswer(option.category)}
                    >
                      {option.text}
                      <span>←</span>
                    </button>
                  ))}
                </div>

                <div className="quiz-navigation">
                  <button
                    className="secondary-btn"
                    onClick={previousQuestion}
                    disabled={currentQuestion === 0}
                  >
                    السابق
                  </button>

                  <button
                    className="primary-btn"
                    onClick={nextQuestion}
                    disabled={!answers[currentQuestion]}
                  >
                    {currentQuestion === quizQuestions.length - 1
                      ? "عرض النتيجة"
                      : "التالي"}
                    ←
                  </button>
                </div>
              </>
            ) : (
              <div className="quiz-result">
                <p className="quiz-label">تحليل ميولك الدراسية</p>
                <h2>المسار الأنسب لك هو:</h2>

                {topPath ? (
                  <>
                    <div className="result-item">
                      <h2>{topPathName}</h2>
                      <p>
                        هذا المسار هو الأقرب إلى اهتماماتك وطريقة تفكيرك
                        وفقًا لإجاباتك في الاختبار.
                      </p>
                    </div>

                    <h3>المادة الاختيارية المقترحة لك</h3>

                    <div className="result-item">
                      <h2>{topSubjectName}</h2>
                      <p>
                        حصلت هذه المادة على أعلى درجة بين اختيارات
                        المسار الذي تم ترشيحه لك.
                      </p>
                    </div>

                    <h3>ملخص التحليل</h3>

                    <div className="result-item">
                      <p>
                        عدد إجاباتك المرتبطة بالمسار:{" "}
                        {pathScores[topPath] || 0}
                      </p>
                      <p>
                        عدد الإجابات المرتبطة بالمادة المقترحة:{" "}
                        {subjectScores[topPath]?.[topSubject] || 0}
                      </p>
                    </div>

                    <h3>الكليات المرتبطة باهتماماتك داخل المسار</h3>

                    {subjectEntries.length > 0 ? (
                      <>
                        <p>
                          يمكنك استكشاف الكليات المرتبطة بكل مادة اختيارية
                          داخل المسار.
                        </p>

                        <div className="quiz-options">
                          {subjectEntries.map(([subjectKey, subjectData]) => (
                            <button
                              key={subjectKey}
                              className={`quiz-option ${
                                currentSubject === subjectKey ? "selected" : ""
                              }`}
                              onClick={() => chooseSubject(subjectKey)}
                            >
                              {subjectData.name}
                              <span>←</span>
                            </button>
                          ))}
                        </div>

                        <h3>
                          كليات مادة {currentSubjectData?.name || topSubjectName}
                        </h3>

                        {currentColleges.length > 0 ? (
                          <>
<div id="colleges-list">
  {visibleColleges.map((college) => (
    <button
      className="result-item"
      key={college.name}
      onClick={() => {
        setSelectedCollegeName(college.name);
        setSelectedGroupName(null);
        setSelectedMajorName(null);
      }}
      style={{
        width: "100%",
        textAlign: "right",
        cursor: "pointer",
      }}
    >
      <strong>{college.name}</strong>
      <p>{college.description}</p>
      <span>استكشاف التخصصات ←</span>
    </button>
  ))}
</div>

                            {currentColleges.length > 3 && (
                              <button
                                className="primary-btn"
                                onClick={() =>
                                  setShowAllColleges(!showAllColleges)
                                }
                              >
                                {showAllColleges
                                  ? "عرض أقل"
                                  : "عرض كل الكليات"}
                              </button>
                            )}
                          </>
                        ) : (
                          <p>
                            لم تتم إضافة كليات لهذه المادة في قاعدة البيانات
                            حتى الآن.
                          </p>
                        )}

 {selectedCollege && (
  <div className="result-item" id="selected-college-details">
<button
  className="secondary-btn"
  onClick={() => {
    if (selectedGroupName) {
      setSelectedGroupName(null);
      setSelectedMajorName(null);
    } else {
      setSelectedCollegeName(null);
      setSelectedGroupName(null);
      setSelectedMajorName(null);

      setTimeout(() => {
        document
          .getElementById("colleges-list")
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
      }, 100);
    }
  }}
>
  ← {selectedGroupName ? "العودة إلى الأقسام" : "العودة إلى الكليات"}
</button>
    <h2>{selectedCollege.name}</h2>
    <p>{selectedCollege.description}</p>

    {selectedCollege.groups && !selectedGroupName && (
      <>
        <h3>الأقسام المتاحة</h3>

        {selectedCollege.groups.map((group) => (
          <button
            className="quiz-option"
            key={group.name}
            onClick={() => {
              setSelectedGroupName(group.name);
              setSelectedMajorName(null);
            }}
            style={{ width: "100%" }}
          >
            {group.name}
            <span>←</span>
          </button>
        ))}
      </>
    )}

    {(!selectedCollege.groups?.length || selectedGroupName) && (
      <>
        {selectedGroup && (
          <>
            <h2>{selectedGroup.name}</h2>
            <p>{selectedGroup.description}</p>
          </>
        )}

        <h3>التخصصات المتاحة</h3>

        {availableMajors.map((major) => (
          <button
            className={`quiz-option ${
              selectedMajorName === major.name ? "selected" : ""
            }`}
            key={major.name}
            onClick={() => setSelectedMajorName(major.name)}
            style={{ width: "100%" }}
          >
            {major.name}
            <span>←</span>
          </button>
        ))}

        {selectedMajor && (
          <div className="result-item">
            <h3>{selectedMajor.name}</h3>
            <p>{selectedMajor.description}</p>

            <h3>مجالات العمل المستقبلية</h3>
            <ul>
              {selectedMajor.careers.map((career) => (
                <li key={career}>{career}</li>
              ))}
            </ul>
          </div>
        )}
      </>
    )}
  </div>
)}
                      </>
                    ) : (
                      <p>
                        بيانات كليات هذا المسار لم تتم إضافتها إلى
                        careerData.ts حتى الآن.
                      </p>
                    )}
                  </>
                ) : (
                  <p>لم نتمكن من تحديد نتيجة الاختبار.</p>
                )}

                <button className="primary-btn" onClick={restartQuiz}>
                  إعادة الاختبار
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      <section className="journey-section" id="journey">
        <div className="section-heading">
          <span />
          <h2>رحلتك نحو المستقبل</h2>
          <span />
        </div>

        <div className="journey-grid">
          {steps.map((step) => (
            <article className="journey-card" key={step.number}>
              <div className="step-number">{step.number}</div>
              <div className="step-icon">{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="paths-section" id="paths">
        <div className="section-heading">
          <span />
          <h2>استكشف عوالم المستقبل</h2>
          <span />
        </div>

        <div className="paths-grid">
          {[
            ["⚕", "الطب وعلوم الحياة"],
            ["⚙", "الهندسة وعلوم الحاسب"],
            ["▥", "الأعمال"],
            ["✎", "الآداب والفنون"],
          ].map(([icon, title]) => (
            <div className="path-card" key={title}>
              <span>{icon}</span>
              <h3>{title}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="final-cta" id="faq">
        <p> YOUR FUTURE...YOUR CHOICES</p>
        <h2>كل رحلة عظيمة تبدأ باكتشاف الذات.</h2>
        <button className="primary-btn" onClick={startJourney}>
          ابدأ رحلتك الآن ←
        </button>
      </section>

      <footer className="footer">
        <span dir="ltr">AI Career Navigator © 2026</span>
        <span>By Eriny Emad</span>
        <span>اكتشف. تعلّم. اختر مستقبلك.</span>
      </footer>
      <ChatWidget isOpen={chatOpen} onOpenChange={setChatOpen} />
    </main>
  );
}
