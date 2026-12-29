import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { ZodError } from "zod";

export function reply(success: boolean, message: string, data?: unknown, status = 200) {
  return NextResponse.json({ success, message, data }, { status });
}

/** An error whose message is safe to show to the visitor. */
export class UserError extends Error {}

export async function handle(action: () => Promise<NextResponse>) {
  try {
    return await action();
  } catch (error) {
    if (error instanceof ZodError) {
      const fields = Object.fromEntries(error.issues.map((i) => [String(i.path[0]), i.message]));
      return reply(false, "Validation failed", fields, 400);
    }
    if (error instanceof UserError) return reply(false, error.message, undefined, 400);
    console.error(error);
    return reply(false, "An unexpected error occurred.", undefined, 500);
  }
}

/** Admin routes need the `x-admin-key` header. They stay closed if no key is set. */
export function isAdmin(request: Request) {
  const expected = Buffer.from(process.env.ADMIN_API_KEY ?? "");
  const given = Buffer.from(request.headers.get("x-admin-key") ?? "");
  return expected.length > 0 && expected.length === given.length && timingSafeEqual(expected, given);
}

export const unauthorized = () => reply(false, "Unauthorized", undefined, 401);

export function parseId(value: string) {
  if (!/^\d+$/.test(value)) throw new UserError("Invalid id.");
  return Number(value);
}
