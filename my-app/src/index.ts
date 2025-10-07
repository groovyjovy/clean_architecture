import { serve } from '@hono/node-server'
import { OpenAPIHono } from "@hono/zod-openapi";
import { PrismaClient } from './generated/prisma/index.js'
import { PrismaClientKnownRequestError } from './generated/prisma/runtime/library.js'
import { userApp } from './presentation/frameworks/user';


const prisma = new PrismaClient()
const app = new OpenAPIHono();

app.get('/', async (c) => {
  const user = await prisma.user.create({
    data: {
      name: `${new Date().toISOString()}`
    }
  })

  return c.text(`Hello ${user.name}!`)
})

app.route('/', userApp);

app.onError((err, c) => {
  if (err instanceof PrismaClientKnownRequestError) {
    console.error(`prismaのよく知られたエラー: ${err}`)
  }
  console.error(`予期せぬエラー: ${err}`)
  return c.text('Internal Server Error', 500)
})

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
