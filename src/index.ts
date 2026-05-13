import { createServer, Server } from "node:http";
import type { Req, Res } from "./types/types";
import { sendResponse } from "./utils";
import { orderRoute } from "./routes/order.route";

const server: Server = createServer((req, res: Res) => {
  const url = req.url ?? "/";
  if (url === "/") {
    sendResponse(res, { message: "welcome to our foodi server" }, 200);
    return;
  }
  if (url.startsWith("/order")) {
    orderRoute(req as Req, res);
    return;
  }
  sendResponse(res, { message: "not found" }, 404);
});
server.listen(5000, () => {
  console.log("server is running at 5000 port");
});
