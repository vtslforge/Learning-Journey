import express from "express";
import { hashPassword } from "./lib/passwordHash";
import jwt from "jsonwebtoken";
import "dotenv/config";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDb } from "./config/db";
import { userSchema } from "./models/users";

const app = express();
app.use(express.json());
app.use(cookieParser());
const port = 3000;
app.use(cors({
  origin: "http://localhost:5173",
}))


// bcrypt
app.get("/", async (_req, res) => {
  const password = "aman";
  res.cookie("name", "vatsalya");
  res.send("Hello World!");
  const hashed = await hashPassword(password);
  console.log(hashed);
});



// jwt
app.get("/jwt", async (_req, res) => {
  const token = jwt.sign({ email: "vatsalya singh" }, "Mysecret");
  console.log(token);
  res.cookie("token", token);
  res.send("welcome jwt");
});



app.get("/jwtverify", (req, res) => {
  const token = req.cookies?.token;
  const data = jwt.verify(token, "Mysecret");
  console.log(data);
  res.send("okk");
});



// db-related
app.post("/signup",async (_req, res) => {
  const { username, email, password, age } = _req.body;
  console.log(username, email, password, age);

  const createdDBuser = await userSchema.create({
    username,
    email,
    password,
    age
  })
  res.send(createdDBuser)
});



async function startServer() {
  try {
    await connectDb();

    app.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
}

startServer();
