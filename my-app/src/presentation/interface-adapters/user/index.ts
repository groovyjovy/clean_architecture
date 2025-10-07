import { type CreateUserUseCase } from "../../../application/use-cases/users/create";
import { type CreateUserInput } from "../../../entities/User";

  export const userController = (useCase: CreateUserUseCase) => ({
    create: async (input: CreateUserInput) => {
      const user = await useCase.execute(input);
      return {
        id: user.id,
        name: user.name,
        createdAt: user.createdAt,
      };
    }
  });
