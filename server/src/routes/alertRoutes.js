import { Router } from 'express';
import { AlertController } from '../controllers/alertController.js';

const router = Router();

router.post('/', AlertController.createOrUpdateAlert);
router.get('/user/:userId', AlertController.getUserAlerts);
router.delete('/:id', AlertController.removeAlert);
router.post('/check-prices-now', AlertController.triggerManualPriceCheck);

export default router;
