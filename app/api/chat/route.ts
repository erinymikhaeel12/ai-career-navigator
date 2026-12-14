
import { NextRequest, NextResponse } from "next/server";
import { careerPaths } from "../../data/careerData";

type PathKey = keyof typeof careerPaths;

const pathKeywords: Record<PathKey, string[]> = {
  health: ["الطب", "طبي", "صحة", "صحي", "أحياء", "تمريض", "صيدلة", "أسنان", "علاج", "علوم الحياة"],
  engineering: ["هندسة", "هندسي", "حاسبات", "حاسب", "كمبيوتر", "برمجة", "روبوت", "تكنولوجيا", "ميكانيكا"],
  business: ["أعمال", "اعمال", "بيزنس", "تجارة", "إدارة", "ادارة", "محاسبة", "اقتصاد", "تسويق", "تمويل"],
  arts: ["فنون", "آداب", "اداب", "تصميم", "جرافيك", "علم نفس", "لغات", "ترجمة", "إعلام", "اعلام"],
};

function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/[ًٌٍَُِّْـ]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .trim();
}

function detectPath(text: string): PathKey | null {
  const normalized = normalize(text);

  const scores = Object.entries(pathKeywords).map(([key, words]) => ({
    key: key as PathKey,
    score: words.filter(word => normalized.includes(normalize(word))).length,
  }));

  scores.sort((a, b) => b.score - a.score);

  if (!scores[0] || scores[0].score === 0) return null;
  if (scores[1] && scores[0].score === scores[1].score) return null;

  return scores[0].key;
}


function buildCompactContext(
  pathData: (typeof careerPaths)[PathKey],
  question: string
) {
  const q = normalize(question);

  const colleges = Object.values(pathData.subjects).flatMap(subject =>
    subject.colleges.map(college => ({
      ...college,
      subjectName: subject.name,
    }))
  );

  const matchedColleges = colleges.filter(college => {
    const collegeName = normalize(college.name);

    const collegeMatch =
      collegeName.length > 3 && q.includes(collegeName);

    const majorMatch = college.majors.some(major => {
      const name = normalize(major.name);
      return name.length > 3 && q.includes(name);
    });

    const groupMatch = (college.groups ?? []).some(group => {
      const name = normalize(group.name);
      return name.length > 3 && q.includes(name);
    });

    return collegeMatch || majorMatch || groupMatch;
  });

  if (matchedColleges.length > 0) {
    return JSON.stringify(
      matchedColleges.slice(0, 2).map(college => ({
        subject: college.subjectName,
        name: college.name,
        description: college.description?.slice(0, 250),
        majors: college.majors.map(major => ({
          name: major.name,
          description: major.description?.slice(0, 200),
          careers: major.careers.slice(0, 5),
        })),
        groups: (college.groups ?? []).map(group => ({
          name: group.name,
          description: group.description?.slice(0, 200),
          majors: group.majors.map(major => ({
            name: major.name,
            description: major.description?.slice(0, 200),
            careers: major.careers.slice(0, 5),
          })),
        })),
      }))
    );
  }

  return JSON.stringify(
    colleges.map(college => ({
      subject: college.subjectName,
      college: college.name,
      majors: college.majors.map(major => major.name),
      groups: (college.groups ?? []).map(group => ({
        name: group.name,
        majors: group.majors.map(major => major.name),
      })),
    }))
  ).slice(0, 4500);
}


export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "إعدادات المساعد الذكي غير مكتملة." },
        { status: 500 }
      );
    }

    const { messages } = await req.json();

    if (!Array.isArray(messages)) {
      return NextResponse.json(
        { error: "صيغة الرسائل غير صحيحة." },
        { status: 400 }
      );
    }

    const userMessages = messages.filter(
      msg => msg.role === "user" && typeof msg.text === "string"
    );

    if (userMessages.length === 0) {
      return NextResponse.json(
        { error: "اكتب سؤالك أولًا." },
        { status: 400 }
      );
    }

    const recentUserText = userMessages
      .slice(-3)
      .map(msg => msg.text)
      .join(" ");

    const selectedPath = detectPath(recentUserText);

    if (!selectedPath) {
      return NextResponse.json({
        reply:
          "ممكن توضح اهتمامك؟ هل سؤالك عن الطب وعلوم الحياة، أو الهندسة وعلوم الحاسب، أو الأعمال، أو الآداب والفنون؟",
      });
    }

    const selectedPathData = careerPaths[selectedPath];
    const compactContext = buildCompactContext(
      selectedPathData,
      recentUserText
    );

    const conversation = messages
      .filter(
        msg =>
          (msg.role === "user" || msg.role === "assistant") &&
          typeof msg.text === "string"
      )
      .slice(-4)
      .map(msg => ({
        role: msg.role,
        content: msg.text.slice(0, 400),
      }));

    const systemPrompt = `
أنت مساعد AI Career Navigator لطلاب الثانوية في مصر.

المسار: ${selectedPathData.name}

قواعدك:
- أجب بالعربية وبأسلوب بسيط ومباشر.
- اعتمد على البيانات المرفقة فقط عند ذكر الكليات والتخصصات.
- لا تخترع أسماء كليات أو تخصصات أو أقسام.
- لا تخلط بين التخصصات والوظائف.
- إذا لم تتوفر المعلومة، قل إنها غير متاحة في قاعدة بيانات الموقع حاليًا.
- لا تعرض التخمينات كحقائق.
- أجب عن سؤال الطالب مباشرة.

بيانات الموقع:
${compactContext}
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
          model: "openai/gpt-oss-120b",
          messages: [
            { role: "system", content: systemPrompt },
            ...conversation,
          ],
          max_completion_tokens: 600,
        }),
      }
    );

    if (!response.ok) {
      const errorDetails = await response.text();
      console.error("Groq API error:", response.status, errorDetails);

      return NextResponse.json(
        { error: "تعذر الحصول على رد من المساعد الذكي حاليًا." },
        { status: 502 }
      );
    }

    const data = await response.json();

    const reply =
      data.choices?.[0]?.message?.content ||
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
