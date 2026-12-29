import { handle, isAdmin, parseId, reply, unauthorized } from "@/lib/api";
import { plain } from "@/lib/json";
import { prisma } from "@/lib/prisma";
import { statusSchema } from "@/lib/validations";

export function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return handle(async () => {
    if (!isAdmin(request)) return unauthorized();
    const id = parseId((await params).id);
    const status = statusSchema.parse(new URL(request.url).searchParams.get("status"));
    return reply(true, "Updated", plain(await prisma.contactSubmission.update({ where: { id }, data: { status } })));
  });
}
