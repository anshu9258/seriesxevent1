import { handle, reply, UserError } from "@/lib/api";
import { sendNewsletterWelcome } from "@/lib/email";
import { prisma } from "@/lib/prisma";
import { newsletterSchema } from "@/lib/validations";

export function POST(request: Request) {
  return handle(async () => {
    const { email } = newsletterSchema.parse(await request.json());
    if (await prisma.subscriber.findUnique({ where: { email } })) {
      throw new UserError("This email is already subscribed.");
    }
    await prisma.subscriber.create({ data: { email } });
    await sendNewsletterWelcome(email);
    return reply(true, "Subscribed! Welcome to SeriesX Events.", undefined, 201);
  });
}
