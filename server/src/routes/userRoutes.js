import { Router } from 'express';
import { UserController } from '../controllers/userController.js';

const router = Router();

router.get('/default', UserController.getOrCreateDefaultUser);
router.post('/', UserController.createUser);

export default router;
