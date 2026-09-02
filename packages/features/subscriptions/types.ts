export const SUBSCRIPTION_PLANS = ["FREE", "PRO", "TEAM", "ENTERPRISE"] as const;

export type SubscriptionPlan = (typeof SUBSCRIPTION_PLANS)[number];

export type SubscriptionDto = {
  plan: SubscriptionPlan;
  source: "user" | "team" | "default";
};

export const PLAN_RANK: Record<SubscriptionPlan, number> = {
  FREE: 0,
  PRO: 1,
  TEAM: 2,
  ENTERPRISE: 3,
};

export function canUsePlan(currentPlan: SubscriptionPlan, requiredPlan: SubscriptionPlan): boolean {
  return PLAN_RANK[currentPlan] >= PLAN_RANK[requiredPlan];
}
