
import { NextRequest, NextResponse } from "next/server";
import { careerPaths } from "../../data/careerData";

type PathKey = keyof typeof careerPaths;

const pathKeywords: Record<PathKey, string[]> = {
  health: [
    "الطب", "طبي", "صحة", "صحي", "أحياء", "احياء",
    "تمريض", "صيدلة", "أسنان", "اسنان", "علاج",
    "علوم الحياة", "جسم الإنسان", "جسم الانسان"
  ],
  engineering: [
    "هندسة", "هندسي", "حاسبات", "حاسب", "كمبيوتر",
    "برمجة", "روبوت", "روبوتات", "تكنولوجيا",
    "كهرباء", "ميكانيكا", "هندسة الحاسب"
  ],
  business: [
    "أعمال", "اعمال", "بيزنس", "تجارة", "تجاره",
    "إدارة", "ادارة", "محاسبة", "محاسبه",
    "اقتصاد", "تسويق", "تمويل", "مشروعات"
  ],
  arts: [
    "فنون", "فن", "آداب", "اداب", "تصميم",
    "جرافيك", "علم نفس", "نفسي", "لغات",
    "ترجمة", "ترجمه", "إعلام", "اعلام"
  ],
};

function detectPath(text: string): PathKey | null {
  const normalizedText = text.toLowerCase();

  const scores = Object.entries(pathKeywords).map(
    ([pathKey, keywords]) => ({
      pathKey: pathKey as PathKey,
      score: keywords.reduce(
        (total, keyword) =>
          total + (normalizedText.includes(keyword) ? 1 : 0),
        0
      ),
    })
  );

  scores.sort((a, b) => b.score - a.score);

  if (
    scores.length === 0 ||
    scores[0].score === 0 ||
    (scores[1] && scores[0].score === scores[1].score)
  ) {
    return null;
  }

  return scores[0].pathKey;
}

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      console.error("GROQ_API_KEY is missing");

      return NextResponse.json(
        { error: "إعدادات المساعد الذكي غير مكتملة." },
        { status: 500 }
      );
    }

    const { messages } = await req.json();

    if (!Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid messages format" },
        { status: 400 }
      );
    }

    const userMessages = messages.filter(
      (msg) =>
        msg.role === "user" &&
        typeof msg.text === "string"
    );

    if (userMessages.length === 0) {
      return NextResponse.json(
        { error: "اكتب سؤالك أولًا." },
        { status: 400 }
      );
    }

    // استخدام آخر أسئلة الطالب لفهم سياق المحادثة
    const recentUserText = userMessages
      .slice(-3)
      .map((msg) => msg.text)
      .join(" ");

    const selectedPath = detectPath(recentUserText);

    // طلب توضيح إذا لم نستطع تحديد المسار
    if (!selectedPath) {
      return NextResponse.json({
        reply:
          "علشان أقدر أساعدك بدقة، ممكن توضح اهتمامك؟ هل سؤالك عن الطب وعلوم الحياة، أو الهندسة وعلوم الحاسب، أو الأعمال، أو الآداب والفنون؟"
      });
    }

    // إرسال بيانات المسار المحدد فقط مع الاحتفاظ بكل تفاصيله
    const selectedPathData = careerPaths[selectedPath];

    const conversation = messages
      .filter(
        (msg) =>
          (msg.role === "user" || msg.role === "assistant") &&
          typeof msg.text === "string"
      )
      .slice(-4)
      .map((msg) => ({
        role: msg.role,
        content: msg.text.slice(0, 700),
      }));

    const systemPrompt = `
أنت مساعد AI Career Navigator، تساعد طلاب الثانوية في مصر على فهم الكليات والتخصصات والمسارات المهنية.

قواعد الإجابة:
1. أجب باللغة العربية دائمًا.
2. استخدم لغة بسيطة ومختصرة ومباشرة.
3. اعتمد على البيانات الموجودة في الموقع فقط عند ذكر أسماء الكليات والتخصصات.
4. لا تخترع أسماء أقسام أو تخصصات أو كليات.
5. لا تعتبر التخصص الموجود في البيانات قسمًا رسميًا في كلية معينة إلا إذا كانت البيانات تؤكد ذلك.
6. إذا لم تجد المعلومة المطلوبة، قل: "المعلومة دي غير متاحة في قاعدة بيانات الموقع حاليًا."
7. لا تخلط بين الأقسام الجامعية والتخصصات الأكاديمية والوظائف.
8. لا تكرر الكلمات أو الجمل.
9. لا تذكر معلومات غير مرتبطة بالسؤال.
10. لا تعرض تخميناتك على أنها حقائق.
11. أجب عن السؤال مباشرة.
12. احتفظ بأسماء الكليات والتخصصات والمجموعات كما وردت في البيانات.
13. لا تحذف أو تتجاهل أي معلومة مرتبطة بسؤال الطالب.

المسار المحدد لسؤال الطالب:
${selectedPathData.name}

بيانات هذا المسار:
${JSON.stringify(selectedPathData)}
`;

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-20b",
          messages: [
            { role: "system", content: systemPrompt },
            ...conversation,
          ],
          max_completion_tokens: 500,
        }),
      }
    );

    if (!response.ok) {
      const errorDetails = await response.text();

      console.error(
        "Groq API error:",
        response.status,
        errorDetails
      );

      return NextResponse.json(
        { error: "تعذر الحصول على رد من المساعد الذكي حاليًا." },
        { status: 502 }
      );
    }

    const data = await response.json();

    const reply =
      data.choices?.[0]?.message?.content ??
      "معذرة، لم أتمكن من تكوين إجابة.";

    return NextResponse.json({ reply });

  } catch (error) {
    console.error("Chat API error:", error);

    return NextResponse.json(
      { error: "حدث خطأ أثناء الاتصال بالمساعد الذكي." },
      { status: 500 }
    );
  }
}
