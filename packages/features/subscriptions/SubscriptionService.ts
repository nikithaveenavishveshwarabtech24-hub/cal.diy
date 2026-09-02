import type { PrismaSubscriptionRepository } from "./repositories/PrismaSubscriptionRepository";
import { canUsePlan, type SubscriptionDto, type SubscriptionPlan } from "./types";

export class SubscriptionService {
  constructor(private readonly repository: PrismaSubscriptionRepository) {}

  async getForUser(userId: number, teamId?: number): Promise<SubscriptionDto> {
    if (teamId) {
      const teamSubscription = await this.repository.findByTeamId(teamId);
      if (teamSubscription) return { plan: teamSubscription.plan, source: "team" };
    }

    const userSubscription = await this.repository.findByUserId(userId);
    if (userSubscription) return { plan: userSubscription.plan, source: "user" };

    return { plan: "FREE", source: "default" };
  }

  async setForUser(userId: number, plan: SubscriptionPlan): Promise<SubscriptionDto> {
    await this.repository.upsertForUser(userId, plan);
    return { plan, source: "user" };
  }

  async canUse(userId: number, requiredPlan: SubscriptionPlan, teamId?: number): Promise<boolean> {
    const subscription = await this.getForUser(userId, teamId);
    return canUsePlan(subscription.plan, requiredPlan);
  }
}
