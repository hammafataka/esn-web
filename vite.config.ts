import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { expand } from "dotenv-expand";
import dotenv from "dotenv";

// Load environment variables and expand them
const myEnv = dotenv.config();
expand(myEnv);

export default defineConfig({
  plugins: [
    react({
      include: "**/*.tsx",
    }),
  ],
  server: {
    watch: {
      usePolling: true,
    },
  },
});
