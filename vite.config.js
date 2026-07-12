import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS ? "/capacitacion-century21-ai/" : "/",
  server: {
    port: 5174,
    strictPort: true,
  },
});
