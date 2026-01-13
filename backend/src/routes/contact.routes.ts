import { Router } from 'express';
import * as contactController from '../controllers/contact.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

router.post('/', contactController.createInquiry);
router.get('/', authenticate, contactController.getUserInquiries);

export default router;
