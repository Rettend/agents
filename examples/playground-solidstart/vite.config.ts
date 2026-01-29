import { resolve } from "node:path";
import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";
import { nitro } from "nitro/vite";
import { solidStart } from "@solidjs/start/config";
import chalk from "chalk";

export default defineConfig({
  plugins: [
    cloudflare(),
    solidStart({
      ssr: false
    }),
    nitro({
      preset: "cloudflare_module"
    }),
    {
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          const timeString = new Date().toLocaleTimeString();
          console.log(
            `[${chalk.blue(timeString)}] ${chalk.green(
              req.method
            )} ${chalk.yellow(req.url)}`
          );
          next();
        });
      },
      name: "requestLogger"
    }
  ],
  resolve: {
    alias: {
      "cloudflare:email": resolve(process.cwd(), "cloudflare-email-mock.ts")
    }
  }
});
