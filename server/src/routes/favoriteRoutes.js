import { Router } from 'express';
import { FavoriteController } from '../controllers/favoriteController.js';

const router = Router();

router.get('/user/:userId', FavoriteController.getUserFavorites);
router.post('/toggle', FavoriteController.toggleFavorite);

export default router;
