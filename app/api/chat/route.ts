
import { NextRequest, NextResponse } from "next/server";
import { careerPaths } from "../../data/careerData";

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

    const conversation = messages
      .filter(
        (msg) =>
          (msg.role === "user" || msg.role === "assistant") &&
          typeof msg.text === "string"
      )
      .slice(-4)
      .map((msg) => ({
        role: msg.role,
        content: msg.text.slice(0, 1000),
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
11. أجب عن السؤال مباشرة، ولا تضف قائمة من عندك.
12. إذا كانت البيانات غير كافية، وضّح ذلك بدلًا من التخمين.

بيانات الموقع:
${JSON.stringify(careerPaths)}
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
      console.error("Groq API error:", response.status, errorDetails);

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
