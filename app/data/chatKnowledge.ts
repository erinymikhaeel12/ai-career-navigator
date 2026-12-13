
import { careerPaths } from "./careerData";

type KnowledgeItem = {
  path: string;
  subject: string;
  college: string;
  major: string;
  description: string;
  careers: string[];
};

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/[ًٌٍَُِّْـ]/g, "")
    .replace(/[؟?.,،!]/g, " ")
    .trim();
}

function getKnowledge(): KnowledgeItem[] {
  const items: KnowledgeItem[] = [];

  Object.values(careerPaths).forEach((path) => {
    Object.values(path.subjects).forEach((subject) => {
      subject.colleges.forEach((college) => {
        college.majors.forEach((major) => {
          items.push({
            path: path.name,
            subject: subject.name,
            college: college.name,
            major: major.name,
            description: major.description,
            careers: major.careers,
          });
        });
      });
    });
  });

  return items;
}


export function findCareerAnswer(question: string): string {
  const query = normalize(question);

  const allPaths = Object.values(careerPaths);

  // تحديد المسار المطلوب
  const requestedPath = allPaths.find((path) => {
    const pathName = normalize(path.name);

    return (
      (query.includes("هندسه") &&
        (pathName.includes("هندسه") || pathName.includes("حاسب"))) ||
      (query.includes("حاسب") && pathName.includes("حاسب")) ||
      (query.includes("طب") && pathName.includes("طب")) ||
      (query.includes("صحه") && pathName.includes("صحه")) ||
      (query.includes("اعمال") && pathName.includes("اعمال")) ||
      (query.includes("اداب") && pathName.includes("اداب"))
    );
  });

  // لو الطالب بيسأل عن كليات مسار معين
  if (
    requestedPath &&
    (query.includes("كليات") ||
      query.includes("كليه") ||
      query.includes("موجوده"))
  ) {
    const colleges = new Map<
      string,
      { name: string; description: string }
    >();

    Object.values(requestedPath.subjects).forEach((subject) => {
      subject.colleges.forEach((college) => {
        colleges.set(college.name, {
          name: college.name,
          description: college.description,
        });
      });
    });

    return `الكليات الموجودة في مسار ${requestedPath.name}:\n\n${Array.from(
      colleges.values()
    )
      .map(
        (college, index) =>
          `${index + 1}. ${college.name}\n${college.description}`
      )
      .join("\n\n")}`;
  }

  // البحث عن التخصصات ومجالات العمل
  const data = getKnowledge();

  const words = query
    .split(/\s+/)
    .filter((word) => word.length > 2);

  const matches = data.filter((item) => {
    const searchableText = normalize(
      `${item.path} ${item.subject} ${item.college} ${item.major} ${item.description} ${item.careers.join(" ")}`
    );

    return words.some((word) => searchableText.includes(word));
  });

  if (matches.length === 0) {
    return "مش لاقي إجابة واضحة في بيانات الموقع عن السؤال ده حاليًا. جرّب تسأل عن كلية أو تخصص أو مجال عمل موجود في الموقع.";
  }

  const uniqueMatches = Array.from(
    new Map(
      matches.map((item) => [
        `${item.path}-${item.college}-${item.major}`,
        item,
      ])
    ).values()
  ).slice(0, 5);

  return uniqueMatches
    .map(
      (item) =>
        `المسار: ${item.path}\nالكلية: ${item.college}\nالتخصص: ${item.major}\nنبذة: ${item.description}\nمجالات العمل: ${item.careers.join("، ")}`
    )
    .join("\n\n");
}

