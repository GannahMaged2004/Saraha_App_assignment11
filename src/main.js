import dotenv from "dotenv"
dotenv.config()

import bootstrap from "./app.bootstrap.js"
import { connectDB } from "./config/db.js"

await connectDB()
bootstrap()