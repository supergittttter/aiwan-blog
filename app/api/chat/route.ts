import { z } from "zod";
import { respond } from "../../../lib/chat.ts";
import { company } from "../../../lib/company.ts";

const bodySchema = z.object({ message: z.string().max(2000) });

const badRequest = { error: "请发一段文字。", code: 400 };

export async function POST(request: Request): Promise<Response> {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return Response.json(badRequest, { status: 400 });
  }
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) return Response.json(badRequest, { status: 400 });
  return Response.json(respond(parsed.data.message, company));
}
