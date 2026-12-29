import { handle, isAdmin, reply, unauthorized } from "@/lib/api";
import { plain } from "@/lib/json";
import { prisma } from "@/lib/prisma";
import { eventSchema } from "@/lib/validations";

export const dynamic = "force-dynamic";

export function GET() {
  return handle(async () => reply(true, "Success", plain(await prisma.event.findMany({ orderBy: { eventDate: "desc" } }))));
}

export function POST(request: Request) {
  return handle(async () => {
    if (!isAdmin(request)) return unauthorized();
    const data = eventSchema.parse(await request.json());
    return reply(true, "Event created", plain(await prisma.event.create({ data })), 201);
  });
}
