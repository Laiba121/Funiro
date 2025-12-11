import express from "express";
import { resetPassword } from "../../controllers/userController.js";

const router = express.Router();

router.use(express.json()); 

router.post("/", resetPassword);

export default router;
