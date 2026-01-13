import { Router } from 'express';
import * as productController from '../controllers/product.controller';
import { authenticate, authorize } from '../middlewares/auth.middleware';

const router = Router();

// Public routes
router.get('/', productController.getAllProducts);
router.get('/categories', productController.getCategories);
router.get('/featured', productController.getFeaturedProducts);
router.get('/:slug', productController.getProductBySlug);

// Protected routes (Admin only)
router.post('/', authenticate, authorize('ADMIN', 'EDITOR'), productController.createProduct);
router.put('/:id', authenticate, authorize('ADMIN', 'EDITOR'), productController.updateProduct);
router.delete('/:id', authenticate, authorize('ADMIN'), productController.deleteProduct);

export default router;
