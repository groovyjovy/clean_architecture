import { type IUserRepository } from "../../repositories/users/index";
import { type CreateUserInput } from "../../../entities/User";
import { type User } from "../../../entities/User";

export type CreateUserUseCase = {
  execute: (data: CreateUserInput) => Promise<User>;
};

export const createUser = (repo: IUserRepository): CreateUserUseCase => ({
  execute: async (data: CreateUserInput) => {
    const user = await repo.create(data);
    return user;
  }
});
