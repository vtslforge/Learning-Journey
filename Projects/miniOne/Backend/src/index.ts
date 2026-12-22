import express from "express";
import { RowDataPacket } from "mysql2";
import pool from "./db/db";
import cors from "cors";
const app = express();
app.use(cors());
app.use(express.json());
const port = 3000;

app.get("/", (_req, res) => {
  res.send("Hello World!");
});

app.get("/con", async (_req, res) => {
  try {
    const connection = await pool.getConnection();
    connection.release();
    res.status(200).json({
      success: true,
      message: "Database connected",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Connection failed",
    });
  }
});

app.post("/signup", async (_req, res) => {
  try {
    const { name, email, password } = _req.body;
    if (!name || !email || !password) {
      res.send(400).json({
        success: false,
        message: "All fields are required",
      });
      return;
    }

    const [result] = await pool.execute(
      `INSERT INTO users (name, email, password) VALUES (?, ?, ?)`,
      [name, email, password],
    );

    res.status(201).json({
      success: true,
      message: "user created",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "signup failed",
    });
    return;
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // Find user by email
    const [result] = await pool.execute<RowDataPacket[]>(
      "SELECT * FROM users WHERE email = ?",
      [email],
    );

    // Check if user exists
    if (result.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Get user details
    const user = result[0];
    console.log(user)

    // Verify password
    if (password !== user.password) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Login success
    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
