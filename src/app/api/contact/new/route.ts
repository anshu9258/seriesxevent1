import { handle, isAdmin, reply, unauthorized } from "@/lib/api";
import { plain } from "@/lib/json";
import { prisma } from "@/lib/prisma";

export function GET(request: Request) {
  return handle(async () => {
    if (!isAdmin(request)) return unauthorized();
    const rows = await prisma.contactSubmission.findMany({ where: { status: "NEW" }, orderBy: { createdAt: "desc" } });
    return reply(true, "Success", plain(rows));
  });
}
