import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    server: "src/server.ts",
    local: "src/local.ts",
  },
  format: ["esm"],
  target: "esnext",
  outDir: "dist",
  clean: true,
  bundle: true,
  splitting: false,
  sourcemap: true,
});