import { type CreateUserUseCase } from "../../../application/use-cases/users/create";
import {type Context } from "hono";
import { type RouteHandler } from "@hono/zod-openapi";
import {createUser} from "../../../routes/users";

export const userController = (
  useCase: CreateUserUseCase
) => ({
  create: (async (c) => {
    const data = c.req.valid("json")
    const user = await useCase.execute(data);
    return c.json({
        id: user.id,
        name: user.name,
        createdAt: user.createdAt,
    }, 201);
  }) satisfies RouteHandler<typeof createUser>
});
