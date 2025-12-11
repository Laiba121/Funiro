import express from 'express';
import { signIn } from '../../controllers/userController.js';

const router = express.Router();

router.use(express.json()); 

router.post('/', signIn);

export default router;
