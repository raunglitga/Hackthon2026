import { Router } from 'express';
import * as articleController from '../controllers/article.controller';
import { authenticate, authorize } from '../middlewares/auth.middleware';

const router = Router();

// Public routes
router.get('/', articleController.getAllArticles);
router.get('/categories', articleController.getCategories);
router.get('/featured', articleController.getFeaturedArticles);
router.get('/:slug', articleController.getArticleBySlug);

// Protected routes
router.post('/', authenticate, authorize('ADMIN', 'EDITOR'), articleController.createArticle);
router.put('/:id', authenticate, authorize('ADMIN', 'EDITOR'), articleController.updateArticle);
router.delete('/:id', authenticate, authorize('ADMIN'), articleController.deleteArticle);

export default router;
