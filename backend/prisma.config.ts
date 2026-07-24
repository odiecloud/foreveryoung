import dotenv from "dotenv";

dotenv.config();

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required in backend/.env");
}

export default {
  schemaPath: "./prisma/schema.prisma",
  adapter: {
    url: databaseUrl,
  },
};
