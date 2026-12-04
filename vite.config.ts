import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The site lives at the root of yrfavcmd.github.io.
// If you ever host it inside a folder (like username.github.io/portfolio), set base to "/portfolio/".
export default defineConfig({
  plugins: [react()],
  base: "/",
});
