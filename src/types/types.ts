import type { IncomingMessage, ServerResponse } from "node:http";
import data from "../../db/data.json" with { type: "json" };

export type Req = IncomingMessage & {
  method: Method;
};
export type Res = ServerResponse;
export type Method = "GET" | "POST" | "PATCH" | "DELETE" | "PUT";

// export interface Order {
//   id: string;
//   customer: string;
//   quantity: number;
//   food: string;
//   price: number;
// }
export type Order = (typeof data)[number];
