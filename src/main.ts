import { serve } from "@hono/node-server";
import { createApp } from "./app";
import { env } from "./config/env";
import { prisma } from "./services/prisma";

const app = createApp(prisma);

serve({ fetch: app.fetch, port: env.PORT }, () => {
  console.log(`Application is running on: http://localhost:${env.PORT}`);
});

const shutdown = async () => {
  await prisma.$disconnect();
  process.exit(0);
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
