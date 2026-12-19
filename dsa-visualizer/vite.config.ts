import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "VITE_");
  return {
    plugins: [react()],
    base: env.VITE_BASE_PATH || "/tools/dsa-visualizer/",
    build: {
      outDir: "../dist/tools/dsa-visualizer",
      emptyOutDir: false,
    },
  };
});
