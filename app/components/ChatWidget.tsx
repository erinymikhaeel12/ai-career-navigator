
"use client";

import { useState, useEffect, useRef } from "react";
import { careerPaths } from "../data/careerData";

type Message = {
  role: "assistant" | "user";
  text: string;
};

type ChatWidgetProps = {
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

type PathKey = keyof typeof careerPaths;

const suggestedQuestions: {
  question: string;
  pathKey: PathKey;
}[] = [
  {
    question: "إيه الكليات المناسبة لمسار الهندسة؟",
    pathKey: "engineering",
  },
  {
    question: "إيه الكليات المناسبة لمسار الطب؟",
    pathKey: "health",
  },
  {
    question: "إيه الكليات المناسبة لمسار الأعمال؟",
    pathKey: "business",
  },
  {
    question: "إيه الكليات المناسبة لمسار الفنون؟",
    pathKey: "arts",
  },
];

// استخراج الكليات والتخصصات من قاعدة البيانات
function getPathAnswer(pathKey: PathKey): string {
  const path = careerPaths[pathKey];

  const colleges = new Map<
    string,
    {
      name: string;
      majors: Set<string>;
      groups: Map<string, Set<string>>;
    }
  >();

  Object.values(path.subjects).forEach((subject) => {
    subject.colleges.forEach((college) => {
      if (!colleges.has(college.name)) {
        colleges.set(college.name, {
          name: college.name,
          majors: new Set<string>(),
          groups: new Map<string, Set<string>>(),
        });
      }

      const currentCollege = colleges.get(college.name)!;

      college.majors.forEach((major) => {
        currentCollege.majors.add(major.name);
      });

      college.groups?.forEach((group) => {
        if (!currentCollege.groups.has(group.name)) {
          currentCollege.groups.set(
            group.name,
            new Set<string>()
          );
        }

        const currentGroup = currentCollege.groups.get(
          group.name
        )!;

        group.majors.forEach((major) => {
          currentGroup.add(major.name);
        });
      });
    });
  });

  if (colleges.size === 0) {
    return "لا توجد كليات مسجلة لهذا المسار حاليًا في قاعدة البيانات.";
  }

  let answer = `الكليات المناسبة لمسار ${path.name} حسب قاعدة البيانات:\n\n`;

  colleges.forEach((college) => {
    answer += `📌 ${college.name}\n`;

    if (college.majors.size > 0) {
      college.majors.forEach((major) => {
        answer += `• ${major}\n`;
      });
    }

    college.groups.forEach((majors, groupName) => {
      answer += `\n${groupName}:\n`;

      majors.forEach((major) => {
        answer += `• ${major}\n`;
      });
    });

    answer += "\n";
  });

  return answer.trim();
}

export default function ChatWidget({
  isOpen: controlledIsOpen,
  onOpenChange,
}: ChatWidgetProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isOpen = controlledIsOpen ?? internalIsOpen;

  const changeOpen = (open: boolean) => {
    setInternalIsOpen(open);
    onOpenChange?.(open);
  };

  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "أهلًا بيك! 👋 أنا مساعدك المهني. اسألني عن التخصصات والكليات والمسارات المهنية.",
    },
  ]);

  // التمرير التلقائي لآخر رسالة
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isLoading]);

  // الأسئلة المقترحة: إجابة مباشرة من قاعدة البيانات بدون AI
  function sendSuggestedQuestion(
    question: string,
    pathKey: PathKey
  ) {
    const answer = getPathAnswer(pathKey);

    setMessages((previous) => [
      ...previous,
      { role: "user", text: question },
      { role: "assistant", text: answer },
    ]);
  }

  // الأسئلة العادية تظل متصلة بالـ AI
  async function sendMessage() {
    const text = message.trim();

    if (!text || isLoading) return;

    const updatedMessages: Message[] = [
      ...messages,
      { role: "user", text },
    ];

    setMessages(updatedMessages);
    setMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "حدث خطأ في الاتصال.");
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: data.reply,
        },
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: "معذرة، حصلت مشكلة في الاتصال بالمساعد الذكي. تأكدي أن Ollama شغال.",
        },
      ]);

      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="chat-widget" dir="rtl">
      {isOpen && (
        <section className="chat-window">
          <header className="chat-header">
            <div>
              <strong>AI Career Assistant</strong>
              <span>مساعدك لاكتشاف مستقبلك</span>
            </div>

            <button
              className="chat-close"
              onClick={() => changeOpen(false)}
              aria-label="إغلاق المحادثة"
            >
              ×
            </button>
          </header>

          <div className="chat-messages">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`chat-message ${
                  item.role === "user"
                    ? "user-message"
                    : "bot-message"
                }`}
                style={{ whiteSpace: "pre-line" }}
              >
                {item.text}
              </div>
            ))}

            {isLoading && (
              <div className="chat-message bot-message">
                جارى التفكير... سيتم الرد خلال 3 دقائق...
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="suggested-questions">
            <span className="suggested-title">
              أسئلة مقترحة
            </span>

            {suggestedQuestions.map((item) => (
              <button
                key={item.pathKey}
                type="button"
                className="suggested-question"
                onClick={() =>
                  sendSuggestedQuestion(
                    item.question,
                    item.pathKey
                  )
                }
                disabled={isLoading}
              >
                {item.question}
              </button>
            ))}
          </div>

          <form
            className="chat-input-area"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <input
              value={message}
              onChange={(event) =>
                setMessage(event.target.value)
              }
              placeholder="اكتب سؤالك هنا..."
              aria-label="اكتب رسالتك"
              disabled={isLoading}
            />

            <button
              type="submit"
              aria-label="إرسال الرسالة"
              disabled={isLoading}
            >
              ➤
            </button>
          </form>
        </section>
      )}

      <button
        className="chat-toggle"
        onClick={() => changeOpen(!isOpen)}
        aria-label={isOpen ? "إغلاق الشات" : "فتح الشات"}
      >
        {isOpen ? (
          "×"
        ) : (
          <span className="chat-toggle-text">
            <strong>AI</strong>
            <small>Assistant</small>
          </span>
        )}
      </button>
    </div>
  );
}
