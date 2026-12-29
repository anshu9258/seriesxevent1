import { handle, reply, UserError } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { newsletterSchema } from "@/lib/validations";

export function POST(request: Request) {
  return handle(async () => {
    const { email } = newsletterSchema.parse(await request.json());
    const { count } = await prisma.subscriber.updateMany({ where: { email }, data: { active: false } });
    if (count === 0) throw new UserError("Email not found.");
    return reply(true, "You have been unsubscribed.");
  });
}
