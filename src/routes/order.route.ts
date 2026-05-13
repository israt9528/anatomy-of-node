import { orderService } from "../service/order.service";
import type { Order, Req, Res } from "../types/types";
import { extractReqInfo, sendResponse } from "../utils";

export const orderRoute = async (req: Req, res: Res) => {
  const { method, params, body } = await extractReqInfo<Omit<Order, "id">>(req);
  const orderId = params[1];
  try {
    if (method === "GET" && !orderId) {
      const orders = await orderService.get();
      sendResponse(
        res,
        { message: "order receive successfully", data: orders },
        200,
      );
      return;
    }
    if (method === "GET" && orderId) {
      const order = await orderService.getById(orderId);
      sendResponse(
        res,
        {
          message: order ? "Order receive successfully" : "order not found",
          data: order,
          error: order ? false : true,
        },
        order ? 200 : 404,
      );
      return;
    }
    if (method === "DELETE" && orderId) {
      const order = await orderService.delete(orderId);
      sendResponse(
        res,
        {
          message: order ? "Order deleted successfully" : "order not found",
          error: order ? false : true,
        },
        order ? 200 : 404,
      );
      return;
    }
    if (method === "POST" && body) {
      const newOrder = await orderService.create(body);
      sendResponse(res, { message: "order added", data: newOrder }, 201);
      return;
    }
    if (method === "PUT" && orderId && body) {
      const updated = await orderService.update(orderId, body);
      sendResponse(
        res,
        {
          data: updated,
          message: updated ? "updated successfully" : "Not found",
        },
        updated ? 200 : 404,
      );
      return;
    }
  } catch (error) {
    sendResponse(
      res,
      { message: error instanceof Error ? error.message : "Server error" },
      500,
    );
  }
};
