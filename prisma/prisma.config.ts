import { defineConfig } from "@prisma/cli";
import dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  datasources: [
    {
      name: "db",
      provider: "sqlite",
      url: process.env.DATABASE_URL!,
    },
  ],
});
