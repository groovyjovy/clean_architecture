import {z} from "@hono/zod-openapi"

export const createUserRequestSchema = z.object({
  name: z.string().min(1)
})

export const createUserResponseSchema = z.object({
    id: z.uuidv7(),
    name: z.string().min(1),
    createdAt: z.date()
})
