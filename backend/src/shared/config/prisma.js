import {PrismaClient} from "../../../generated/prisma/client.ts"
import {PrismaPg} from "@prisma/adapter-pg"
import { env } from "./env.js"

const adapter = new PrismaPg({
    connectionString : env.database.dbUrl
})

export const prisma = new PrismaClient({
    adapter
})