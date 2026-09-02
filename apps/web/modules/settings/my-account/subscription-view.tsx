"use client";

import { SUBSCRIPTION_PLANS, type SubscriptionPlan } from "@calcom/features/subscriptions/types";
import { useLocale } from "@calcom/lib/hooks/useLocale";
import { trpc } from "@calcom/trpc/react";
import { Button } from "@calcom/ui/components/button";
import type { ReactElement } from "react";

const planDetails: Record<SubscriptionPlan, { title: string; description: string }> = {
  FREE: { title: "subscription_plan_free", description: "subscription_plan_free_description" },
  PRO: { title: "subscription_plan_pro", description: "subscription_plan_pro_description" },
  TEAM: { title: "subscription_plan_team", description: "subscription_plan_team_description" },
  ENTERPRISE: {
    title: "subscription_plan_enterprise",
    description: "subscription_plan_enterprise_description",
  },
};

export function SubscriptionView(): ReactElement {
  const { t } = useLocale();
  const utils = trpc.useUtils();
  const current = trpc.viewer.subscriptions.current.useQuery();
  const updatePlan = trpc.viewer.subscriptions.setPlan.useMutation({
    onSuccess: () => utils.viewer.subscriptions.current.invalidate(),
  });

  if (current.isLoading) return <div className="p-6">{t("loading")}</div>;
  if (current.isError) return <div className="p-6">{t("something_went_wrong")}</div>;

  return (
    <div className="mx-auto w-full max-w-3xl space-y-8 p-6">
      <div>
        <h1 className="text-emphasis text-xl font-semibold">{t("subscription")}</h1>
        <p className="text-subtle mt-1 text-sm">{t("subscription_description")}</p>
      </div>
      <div className="border-subtle bg-subtle rounded-md border p-5">
        <p className="text-subtle text-sm">{t("current_plan")}</p>
        <p className="text-emphasis mt-1 text-2xl font-semibold">{t(planDetails[current.data.plan].title)}</p>
        <p className="text-subtle mt-1 text-sm">{t(`subscription_source_${current.data.source}`)}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {SUBSCRIPTION_PLANS.map((plan) => {
          const isCurrent = current.data.plan === plan;
          let buttonColor: "secondary" | "primary";
          if (isCurrent) {
            buttonColor = "secondary";
          } else {
            buttonColor = "primary";
          }
          let buttonLabel = t("upgrade");
          if (isCurrent) buttonLabel = t("current_plan");
          if (plan === "FREE" && !isCurrent) buttonLabel = t("downgrade");

          return (
            <div key={plan} className="border-subtle rounded-md border p-5">
              <h2 className="text-emphasis font-semibold">{t(planDetails[plan].title)}</h2>
              <p className="text-subtle mt-1 text-sm">{t(planDetails[plan].description)}</p>
              <Button
                className="mt-5"
                color={buttonColor}
                disabled={isCurrent || updatePlan.isPending}
                onClick={(): void => updatePlan.mutate({ plan })}>
                {buttonLabel}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
