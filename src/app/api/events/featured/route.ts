import { handle, reply } from "@/lib/api";
import { plain } from "@/lib/json";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export function GET() {
  return handle(async () => {
    const rows = await prisma.event.findMany({ where: { featured: true }, orderBy: { eventDate: "desc" } });
    return reply(true, "Success", plain(rows));
  });
}
