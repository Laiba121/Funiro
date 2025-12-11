import express from 'express';
import { signup } from '../../controllers/userController.js';

const router = express.Router();
router.use(express.json()); 
router.use(express.urlencoded({ extended: true })); 

router.post('/', signup);

export default router;
