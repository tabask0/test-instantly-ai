import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default {
  development: {
    client: "better-sqlite3",
    connection: {
      filename: join(__dirname, "dev.sqlite3"),
    },
    migrations: {
      directory: join(__dirname, "migrations"),
    },
    useNullAsDefault: true,
  },
};
