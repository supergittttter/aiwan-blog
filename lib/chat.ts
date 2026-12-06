import { stageLabel, type Company } from "./company.ts";

export type ChatRefusalReason = "empty" | "abuse" | "script";

export type ChatResult =
  | { kind: "refused"; reason: ChatRefusalReason }
  | { kind: "answered"; text: string };

const refusals: Record<ChatRefusalReason, string> = {
  empty: "请输入想了解的内容。",
  abuse: "这里不接受辱骂。可以问项目、工作室或文章。",
  script: "这里不接受脚本或代码。可以问项目、工作室或文章。",
};

export function refusalText(reason: ChatRefusalReason): string {
  return refusals[reason];
}

const abusePhrases = [
  "傻逼",
  "傻b",
  "脑残",
  "废物",
  "滚蛋",
  "去死",
  "操你",
  "妈的",
  "狗屎",
  "白痴",
  "贱人",
  "狗屁",
];

const abuseWords =
  /\b(?:fuck|shit|bitch|asshole|bastard|dick|cunt)(?:s|es|ed|ing|er|ty)?\b/i;

const scriptMarkers = [
  "<script",
  "</script",
  "javascript:",
  "onerror=",
  "onload=",
  "onclick=",
  "eval(",
  "new function",
  "document.cookie",
  "<?php",
  "#!/",
  "```",
  "require(",
  "<iframe",
  "<svg",
  "data:text/html",
  "drop table",
  "delete from",
];

const importFrom = /\bimport\s+[\w*{}\s,]+?\s+from\b/i;

function isAbuse(lower: string): boolean {
  return abusePhrases.some((p) => lower.includes(p)) || abuseWords.test(lower);
}

function isScript(lower: string): boolean {
  if (scriptMarkers.some((m) => lower.includes(m))) return true;
  if (importFrom.test(lower)) return true;
  return lower.includes("{") && lower.includes("}") && lower.includes(";");
}

interface AnswerRule {
  keywords: string[];
  answer: (source: Company) => string;
}

const answerRules: AnswerRule[] = [
  {
    keywords: ["project", "项目", "做什么", "产品"],
    answer: (c) =>
      c.projects
        .map((p) => `${p.name}（${stageLabel[p.stage]}）：${p.summary}`)
        .join("\n"),
  },
  {
    keywords: ["介绍", "工作室", "你是谁", "about"],
    answer: (c) => `${c.name}，${c.form}。${c.intro}`,
  },
  {
    keywords: ["联系", "邮箱", "email", "邮件"],
    answer: (c) => `邮箱 ${c.email}，站点 ${c.site}。`,
  },
  {
    keywords: ["文章", "博客", "文", "post"],
    answer: (c) => c.posts.map((p) => `${p.date} ${p.title}`).join("\n"),
  },
];

const fallback = "我是 AIWAN Studio 的博客。可以问工作室介绍、项目，或文章。";

export function respond(raw: unknown, source: Company): ChatResult {
  if (typeof raw !== "string" || raw.trim() === "") {
    return { kind: "refused", reason: "empty" };
  }
  const lower = raw.toLowerCase();
  if (isAbuse(lower)) return { kind: "refused", reason: "abuse" };
  if (isScript(lower)) return { kind: "refused", reason: "script" };

  const rule = answerRules.find((r) =>
    r.keywords.some((k) => lower.includes(k)),
  );
  return { kind: "answered", text: rule ? rule.answer(source) : fallback };
}
