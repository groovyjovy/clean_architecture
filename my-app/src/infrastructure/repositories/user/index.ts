import { prisma } from '../../prisma';
import type { User, CreateUserInput } from '../../../entities/User';
import { type IUserRepository } from '../../../application/repositories/users';

export const userRepository: IUserRepository = {
  create: async (data: CreateUserInput): Promise<User> => {
    const user = await prisma.user.create({
      data: {
        name: data.name,
      }
    });

    return {
      id: user.id,
      name: user.name,
      createdAt: user.createdAt,
    };
  }
};
