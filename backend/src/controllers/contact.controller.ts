import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../middlewares/errorHandler';
import { AuthRequest } from '../middlewares/auth.middleware';
import { logger } from '../utils/logger';

const prisma = new PrismaClient();

// Create contact inquiry
export const createInquiry = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    const userId = req.user?.userId;

    const inquiry = await prisma.contactInquiry.create({
      data: {
        userId,
        name,
        email,
        phone,
        subject,
        message,
        status: 'pending'
      }
    });

    logger.info('New contact inquiry submitted', {
      inquiryId: inquiry.id,
      userId,
      email,
      subject,
      status: inquiry.status
    });

    res.status(201).json({
      message: 'Inquiry submitted successfully',
      inquiry: inquiry
    });
  } catch (error) {
    next(error);
  }
};

// Get user's inquiries
export const getUserInquiries = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.userId;

    const inquiries = await prisma.contactInquiry.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });

    res.json({ inquiries });
  } catch (error) {
    next(error);
  }
};
