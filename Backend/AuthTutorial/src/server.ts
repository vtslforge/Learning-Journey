import express from "express";
import { hashPassword } from "./lib/passwordHash";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";

const app = express();
app.use(cookieParser());
const port = 3000;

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
  console.log(data)
  res.send("okk")
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
