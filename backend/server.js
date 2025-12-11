import express from "express";
import http from "http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import chatSocket from "./socket/Chat.js";

// Product Routes
import deleteProduct from "./routes/productApi/deleteProduct.js";
import updateProduct from "./routes/productApi/updateProduct.js";
import createProduct from "./routes/productApi/createProduct.js";
import GetAll from "./routes/productApi/getAll.js";
import GetById from "./routes/productApi/getById.js";
import GetBySlug from "./routes/productApi/getBySlug.js";

// User Routes
import forgotPassword from "./routes/userApi/forgotPass.js";
import resetPassword from "./routes/userApi/resetPass.js";
import signinRoute from "./routes/userApi/signIn.js";
import signupRoute from "./routes/userApi/signUp.js";
import verifyRoute from "./routes/userApi/verifyCode.js";

dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Product APIs
app.use("/api/products", GetAll);
app.use("/api/products", GetById);
app.use("/api/products", GetBySlug);
app.use("/api/products", createProduct);
app.use("/api/products", updateProduct);
app.use("/api/products", deleteProduct);

// User APIs
app.use("/api/signup", signupRoute);
app.use("/api/signin", signinRoute);
app.use("/api/verify", verifyRoute);
app.use("/api/forgot-password", forgotPassword);
app.use("/api/reset-password", resetPassword);

// Serve Uploads
app.use("/uploads", express.static("uploads"));
chatSocket(io);

// Server start
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
