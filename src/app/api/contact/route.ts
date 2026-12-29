import { handle, isAdmin, reply, unauthorized } from "@/lib/api";
import { plain } from "@/lib/json";
import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validations";

export function POST(request: Request) {
  return handle(async () => {
    const data = contactSchema.parse(await request.json());
    const saved = await prisma.contactSubmission.create({ data });
    return reply(true, "Thank you! We received your message and will contact you within 24-48 hours.", Number(saved.id), 201);
  });
}

export function GET(request: Request) {
  return handle(async () => {
    if (!isAdmin(request)) return unauthorized();
    return reply(true, "Success", plain(await prisma.contactSubmission.findMany({ orderBy: { createdAt: "desc" } })));
  });
}
