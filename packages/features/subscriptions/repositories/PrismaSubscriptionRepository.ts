import type { PrismaClient } from "@calcom/prisma";
import type { SubscriptionPlan } from "../types";

type SubscriptionRecord = {
  plan: SubscriptionPlan;
};

export class PrismaSubscriptionRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findByUserId(userId: number): Promise<SubscriptionRecord | null> {
    return this.prisma.subscription.findUnique({ where: { userId }, select: { plan: true } });
  }

  async findByTeamId(teamId: number): Promise<SubscriptionRecord | null> {
    return this.prisma.subscription.findUnique({ where: { teamId }, select: { plan: true } });
  }

  async upsertForUser(userId: number, plan: SubscriptionPlan): Promise<void> {
    await this.prisma.subscription.upsert({
      where: { userId },
      create: { userId, plan },
      update: { plan },
    });
  }
}
