import { OpenAPIHono } from "@hono/zod-openapi";
import { type RouteHandler } from "@hono/zod-openapi";
import { createUser as createUserRoute } from "../../routes/users";
import { userController } from "../../interface-adapters/user";
import { createUser as createUserUseCase } from "../../../application/use-cases/users/create";
import { userRepository } from "../../../infrastructure/repositories/user";

export const userApp = new OpenAPIHono();

const useCase = createUserUseCase(userRepository);
const controller = userController(useCase);

userApp.openapi(createUserRoute, (async (c) => {
    const data = c.req.valid("json");
    const result = await controller.create(data);
    return c.json(result, 201);
  }));
