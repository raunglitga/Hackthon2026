import { Router } from 'express';
import * as exchangeRateController from '../controllers/exchangeRate.controller';

const router = Router();

router.get('/current', exchangeRateController.getCurrentRates);
router.get('/calculate', exchangeRateController.calculateExchange);
router.get('/historical', exchangeRateController.getHistoricalRates);

export default router;
