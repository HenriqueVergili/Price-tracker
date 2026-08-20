import { Router } from 'express';
import { RecommendationController } from '../controllers/recommendationController.js';

const router = Router();

router.get('/user/:userId', RecommendationController.getRecommendations);

export default router;
