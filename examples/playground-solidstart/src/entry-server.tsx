// @refresh reload
import { createHandler, StartServer } from "@solidjs/start/server";
import { routeAgentRequest } from "agents";
import { Chat } from "./agents/chat";
import { Rpc } from "./agents/rpc";
import { Scheduler } from "./agents/scheduler";
import { Stateful } from "./agents/stateful";

export { Scheduler, Stateful, Chat, Rpc };

const handler = createHandler(() => (
  <StartServer
    document={({ assets, children, scripts }) => (
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="icon" href="/favicon.ico" />
          {assets}
        </head>
        <body>
          <div id="app">{children}</div>
          {scripts}
        </body>
      </html>
    )}
  />
));

export default {
  fetch(request: Request, env: any, ctx: any) {
    if (request.url.includes("/agents/")) {
      return routeAgentRequest(request, env);
    }
    return handler(request, env, ctx);
  }
};
