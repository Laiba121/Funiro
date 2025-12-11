import express from "express";
import { forgotPassword } from "../../controllers/userController.js";

const router = express.Router();

router.use(express.json()); 

router.post("/", forgotPassword);

export default router;

