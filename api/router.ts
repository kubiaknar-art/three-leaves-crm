import { authRouter } from "./auth-router";
import { crmRouter } from "./crm-router";
import { quotePdfRouter } from "./quote-pdf";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  crm: crmRouter,
  quotePdf: quotePdfRouter,
});

export type AppRouter = typeof appRouter;
