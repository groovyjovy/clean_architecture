import { createUserRequestSchema, createUserResponseSchema } from "../../schemas/users";
import { createRoute } from "@hono/zod-openapi";

export const createUser = createRoute({
  method: "post",
  path: "/users",
  request: {
    body: {
        content: {
            "application/json": {
                schema: createUserRequestSchema
            }
        }
    }
  },
  responses: {
    201: {
        description: "ユーザー作成成功",
        content: {
            "application/json": {
                schema: createUserResponseSchema
            }
        }
    }
  }
});

export * from "./index";
