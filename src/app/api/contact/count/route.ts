import { handle, isAdmin, reply, unauthorized } from "@/lib/api";
import { prisma } from "@/lib/prisma";

export function GET(request: Request) {
  return handle(async () => {
    if (!isAdmin(request)) return unauthorized();
    return reply(true, "Success", await prisma.contactSubmission.count({ where: { status: "NEW" } }));
  });
}
