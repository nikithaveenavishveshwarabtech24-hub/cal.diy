import { createNextApiHandler } from "@calcom/trpc/server/createNextApiHandler";
import { subscriptionRouter } from "@calcom/trpc/server/routers/subscriptions/_router";

export default createNextApiHandler(subscriptionRouter);
