import { Router } from 'express';
import { authenticate, authorize } from '../middlewares/auth.middleware';

const router = Router();

// All admin routes require authentication and admin role
router.use(authenticate);
router.use(authorize('ADMIN', 'EDITOR', 'APPROVER'));

// Dashboard
router.get('/dashboard', (req, res) => {
  res.json({ message: 'Admin dashboard data' });
});

// User management
router.get('/users', (req, res) => {
  res.json({ message: 'User list' });
});

// Application management
router.get('/applications', (req, res) => {
  res.json({ message: 'All applications' });
});

export default router;
