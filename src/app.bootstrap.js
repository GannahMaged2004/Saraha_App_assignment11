import express from "express"
import { NODE_ENV, port } from "./config/config.service.js"

import authRoutes from "./modules/auth/index.js"
import userRoutes from "./modules/user/index.js"
import messageRoutes from "./modules/message/index.js"

function bootstrap() {
  const app = express()

  
  app.use(express.json())

  app.get("/", (req, res) => res.send("Hello World!"))

  app.use("/auth", authRoutes)
  app.use("/user", userRoutes)
  app.use("/message", messageRoutes)
  app.use("/upload", express.static("uploads"));

  app.use((req, res) => {
    return res.status(404).json({ message: "Invalid application routing" })
  })

  app.use((error, req, res, next) => {
    const status = error.cause?.status ?? 500

    return res.status(status).json({
      error_message:
        status === 500
          ? "something went wrong"
          : error.message ?? "something went wrong",
      stack: NODE_ENV === "development" ? error.stack : undefined,
    })
  })

  app.listen(port, () => {
    console.log(`Server running on port ${port}`)
  })
}

export default bootstrap