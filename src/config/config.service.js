import { resolve } from "node:path"

const NODE_ENV = process.env.NODE_ENV || "development"

const envPath = {
  development: ".env.development",
  production: ".env.production",
}



export { NODE_ENV }

export const port = process.env.PORT ?? 7000

export const DB_HOST = process.env.DB_HOST ?? "127.0.0.1"
export const DB_PORT = process.env.DB_PORT ?? 3306
export const DB_PASSWORD = process.env.DB_PASSWORD ?? ""
export const DB_USER = process.env.DB_USER ?? "root"
export const DB_NAME = process.env.DB_NAME ?? "test"

export const SALT_ROUND = parseInt(process.env.SALT_ROUND ?? "10")