import mongoose from "mongoose"

export const connectDB = async () => {
  console.log("Connecting to DB...")  
  try {
    console.log("DB_URL =", process.env.DB_URL)
    await mongoose.connect(process.env.DB_URL)
    console.log("DB connected")
  } catch (err) {
    console.error("DB connection failed", err)
    process.exit(1)
  }
}