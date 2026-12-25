import mongoose from 'mongoose'

export async function connectDb() {
    try {
        await mongoose.connect(process.env.MONGODB_URI!)
        console.log("DB connected")
    } catch (error) {
        console.error("connection failed",error)
        process.exit(1)
    }
}