import { PrismaSubscriptionRepository } from "@calcom/features/subscriptions/repositories/PrismaSubscriptionRepository";
import { SubscriptionService } from "@calcom/features/subscriptions/SubscriptionService";
import { SUBSCRIPTION_PLANS } from "@calcom/features/subscriptions/types";
import { prisma } from "@calcom/prisma";
import authedProcedure from "@calcom/trpc/server/procedures/authedProcedure";
import { router } from "@calcom/trpc/server/trpc";
import { z } from "zod";

const subscriptionService: SubscriptionService = new SubscriptionService(
  new PrismaSubscriptionRepository(prisma)
);

const planSchema = z.enum(SUBSCRIPTION_PLANS) as z.ZodEnum<typeof SUBSCRIPTION_PLANS>;

export const subscriptionRouter: ReturnType<typeof router> = router({
  current: authedProcedure
    .input(z.object({ teamId: z.number().int().positive().optional() }).optional())
    .query(({ ctx, input }) => subscriptionService.getForUser(ctx.user.id, input?.teamId)),
  setPlan: authedProcedure.input(z.object({ plan: planSchema })).mutation(({ ctx, input }) => {
    return subscriptionService.setForUser(ctx.user.id, input.plan);
  }),
  canUse: authedProcedure
    .input(z.object({ requiredPlan: planSchema, teamId: z.number().int().positive().optional() }))
    .query(({ ctx, input }) => subscriptionService.canUse(ctx.user.id, input.requiredPlan, input.teamId)),
});
