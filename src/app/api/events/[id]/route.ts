import { handle, isAdmin, parseId, reply, unauthorized, UserError } from "@/lib/api";
import { plain } from "@/lib/json";
import { prisma } from "@/lib/prisma";
import { eventSchema } from "@/lib/validations";

interface Context {
  params: Promise<{ id: string }>;
}

export function GET(_: Request, { params }: Context) {
  return handle(async () => {
    const id = parseId((await params).id);
    const event = await prisma.event.findUnique({ where: { id } });
    if (!event) throw new UserError(`Event #${id} not found`);
    return reply(true, "Success", plain(event));
  });
}

export function PUT(request: Request, { params }: Context) {
  return handle(async () => {
    if (!isAdmin(request)) return unauthorized();
    const id = parseId((await params).id);
    const data = eventSchema.parse(await request.json());
    return reply(true, "Event updated", plain(await prisma.event.update({ where: { id }, data })));
  });
}

export function DELETE(request: Request, { params }: Context) {
  return handle(async () => {
    if (!isAdmin(request)) return unauthorized();
    await prisma.event.deleteMany({ where: { id: parseId((await params).id) } });
    return reply(true, "Event deleted");
  });
}
