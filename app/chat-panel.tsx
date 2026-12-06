"use client";

import { useState, type FormEvent } from "react";
import { z } from "zod";
import { refusalText, respond, type ChatResult } from "../lib/chat.ts";
import { company } from "../lib/company.ts";

interface Line {
  from: "visitor" | "blog";
  text: string;
}

const resultSchema: z.ZodType<ChatResult> = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("refused"),
    reason: z.enum(["empty", "abuse", "script"]),
  }),
  z.object({ kind: z.literal("answered"), text: z.string() }),
]);

const offline = "暂时连不上博客，请再试一次。";

async function askServer(message: string): Promise<ChatResult> {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ message }),
  });
  if (!res.ok) throw new Error(`chat request failed: ${res.status}`);
  return resultSchema.parse(await res.json());
}

export function ChatPanel() {
  const [draft, setDraft] = useState("");
  const [lines, setLines] = useState<Line[]>([]);
  const [pending, setPending] = useState(false);

  const append = (...next: Line[]) => setLines((prev) => [...prev, ...next]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = draft;
    const local = respond(message, company);
    if (local.kind === "refused") {
      setDraft("");
      append({ from: "blog", text: refusalText(local.reason) });
      return;
    }

    setPending(true);
    try {
      const result = await askServer(message);
      setDraft("");
      if (result.kind === "refused") {
        append({ from: "blog", text: refusalText(result.reason) });
      } else {
        append({ from: "visitor", text: message }, { from: "blog", text: result.text });
      }
    } catch {
      append({ from: "blog", text: offline });
    } finally {
      setPending(false);
    }
  }

  return (
    <section
      aria-labelledby="chat"
      className="flex flex-col gap-4 rounded-lg border border-line bg-panel p-4"
    >
      <h2 id="chat" className="text-sm font-medium text-muted">
        和博客聊聊
      </h2>
      {lines.length > 0 && (
        <ol aria-live="polite" className="flex flex-col gap-3 text-sm leading-6">
          {lines.map((line, i) => (
            <li
              key={i}
              className={
                line.from === "visitor"
                  ? "self-end rounded-md bg-accent/15 px-3 py-2"
                  : "whitespace-pre-line rounded-md border border-line px-3 py-2"
              }
            >
              {line.text}
            </li>
          ))}
        </ol>
      )}
      <form onSubmit={onSubmit} className="flex flex-col gap-2 sm:flex-row sm:items-end">
        <label className="flex flex-1 flex-col gap-1 text-sm text-muted">
          问博客
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={2000}
            placeholder="比如：你们在做什么项目"
            className="rounded-md border border-line bg-canvas px-3 py-2 text-ink outline-none placeholder:text-muted/70 focus:border-accent"
          />
        </label>
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-canvas disabled:opacity-50"
        >
          发送
        </button>
      </form>
    </section>
  );
}
