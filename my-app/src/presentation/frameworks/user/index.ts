  import { OpenAPIHono } from "@hono/zod-openapi";
  import { createUser } from "../../../routes/users";
  import { userController } from "../../interface-adapters/user";
  import { createUser as createUserUseCase } from "../../../application/use-cases/users/create";
  import { userRepository } from "../../../infrastructure/repositories/user";

  export const userApp = new OpenAPIHono();
  
  const useCase = createUserUseCase(userRepository);  // repository → useCase
  const controller = userController(useCase);          // useCase → controller

  userApp.openapi(createUser, controller.create);     // controller → route
  