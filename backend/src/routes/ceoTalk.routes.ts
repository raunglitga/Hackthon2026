import { Router } from 'express';
import * as ceoTalkController from '../controllers/ceoTalk.controller';

const router = Router();

router.get('/', ceoTalkController.getAllCEOTalks);
router.get('/featured', ceoTalkController.getFeaturedCEOTalks);
router.get('/:slug', ceoTalkController.getCEOTalkBySlug);

export default router;
