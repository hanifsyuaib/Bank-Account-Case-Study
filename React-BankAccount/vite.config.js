import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import svgr from "vite-plugin-svgr";
import checker from "vite-plugin-checker";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());

  return {
    root: "src",
    base: "/",
    plugins: [
      react(),
      svgr(),
    ],
    publicDir: process.cwd() + "/public",
    resolve: {
      alias: {
        "@": process.cwd() + "/src",
      },
    },
    server: {
      // port: env.VITE_PORT ?? 3000,
      port: 3001,
      proxy: {
        "/api/": {
          // target: env.VITE_BACKEND_URL,
          target: "http://localhost:7776",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\//, ""),
        },
        "/static/": {
          // target: env.VITE_STATIC_SERVER_URL,
          target: "http://localhost:3003",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/static\//, ""),
        },
      },
    },
    envDir: process.cwd(),
    build: {
      outDir: process.cwd() + "/build",
      emptyOutDir: true,
      commonjsOptions: {
        transformMixedEsModules: true,
      },
      sourcemap: true,
    },
    preview: {
      // port: env.VITE_PORT ?? 3000,
      port: 3001,
    },
  };
});
