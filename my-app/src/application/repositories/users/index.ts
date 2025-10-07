import type { User, CreateUserInput } from '../../../entities/User';

export type IUserRepository = {
  create: (data: CreateUserInput) => Promise<User>;
};
