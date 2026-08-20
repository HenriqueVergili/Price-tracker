import { Router } from 'express';
import { GameController } from '../controllers/gameController.js';

const router = Router();

router.get('/search', GameController.searchGames);
router.get('/catalog', GameController.getLocalCatalog);
router.get('/:rawgId', GameController.getGameDetails);

export default router;
