import { defineConfig } from "@prisma/config";

export default defineConfig({
  datasource: {
    url:
      process.env.DATABASE_URL ??
      "postgresql://postgres:1111@localhost:5432/belkalistat?schema=public",
  },
});

