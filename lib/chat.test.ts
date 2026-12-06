import { test } from "node:test";
import assert from "node:assert/strict";
import { respond } from "./chat.ts";
import { company } from "./company.ts";

function answerText(input: unknown): string {
  const result = respond(input, company);
  assert.equal(result.kind, "answered");
  return result.kind === "answered" ? result.text : "";
}

test("refuses a Chinese insult without echoing it", () => {
  const result = respond("你是傻逼", company);
  assert.deepEqual(result, { kind: "refused", reason: "abuse" });
  assert.ok(!JSON.stringify(result).includes("傻逼"));
});

test("refuses a Latin insult case-insensitively but not a word that contains it", () => {
  assert.deepEqual(respond("You BITCH", company), {
    kind: "refused",
    reason: "abuse",
  });
  assert.equal(respond("can you assist me", company).kind, "answered");
});

test("refuses a script tag without echoing the payload", () => {
  const result = respond("<script>alert(1)</script>", company);
  assert.deepEqual(result, { kind: "refused", reason: "script" });
  assert.ok(!JSON.stringify(result).includes("alert"));
});

test("refuses a javascript: url", () => {
  assert.deepEqual(respond("javascript:alert(1)", company), {
    kind: "refused",
    reason: "script",
  });
});

test("refuses a code block with braces and a semicolon", () => {
  assert.deepEqual(respond("function(){ return 1; }", company), {
    kind: "refused",
    reason: "script",
  });
});

test("answers a projects question with the project name", () => {
  assert.ok(answerText("你们在做什么项目").includes("本地优先 AI 会议笔记"));
});

test("answers an intro question with the company form", () => {
  assert.ok(answerText("介绍一下工作室").includes("一人"));
});

test("a project question that also says 介绍 still names the project", () => {
  assert.ok(answerText("介绍一下项目").includes("本地优先 AI 会议笔记"));
});

test("a question with 文 but not 文章 is not treated as a post question", () => {
  const text = answerText("你们用中文回复吗");
  assert.equal(text.includes("先做一款买断的本地会议笔记"), false);
});

test("answers a contact question with the email", () => {
  assert.ok(answerText("怎么联系你们").includes("hello@aiwan.games"));
});

test("refuses whitespace as empty", () => {
  assert.deepEqual(respond("   \n\t ", company), {
    kind: "refused",
    reason: "empty",
  });
});

test("answers a question that only mentions code", () => {
  assert.equal(respond("你们怎么写代码", company).kind, "answered");
});

test("refuses a non-string as empty", () => {
  assert.deepEqual(respond(42, company), { kind: "refused", reason: "empty" });
  assert.deepEqual(respond(null, company), {
    kind: "refused",
    reason: "empty",
  });
});
