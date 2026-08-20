import { Router } from 'express';
import userRoutes from './userRoutes.js';
import gameRoutes from './gameRoutes.js';
import alertRoutes from './alertRoutes.js';
import favoriteRoutes from './favoriteRoutes.js';
import recommendationRoutes from './recommendationRoutes.js';

const apiRouter = Router();

apiRouter.use('/users', userRoutes);
apiRouter.use('/games', gameRoutes);
apiRouter.use('/alerts', alertRoutes);
apiRouter.use('/favorites', favoriteRoutes);
apiRouter.use('/recommendations', recommendationRoutes);

export default apiRouter;
