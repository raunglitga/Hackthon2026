import { Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../middlewares/errorHandler';
import { AuthRequest } from '../middlewares/auth.middleware';
import { logger } from '../utils/logger';

const prisma = new PrismaClient();

// Generate application number
const generateApplicationNumber = (): string => {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `APP${year}${month}${random}`;
};

// Get user's applications
export const getUserApplications = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.userId;
    const { status, page = 1, limit = 10 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const where: any = { userId };

    if (status) {
      where.status = status;
    }

    const [applications, total] = await Promise.all([
      prisma.loanApplication.findMany({
        where,
        include: {
          product: {
            select: { id: true, name: true, slug: true }
          },
          company: {
            select: { id: true, companyName: true, taxId: true }
          }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: Number(limit)
      }),
      prisma.loanApplication.count({ where })
    ]);

    res.json({
      applications,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error) {
    next(error);
  }
};

// Get application by ID
export const getApplicationById = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;

    const application = await prisma.loanApplication.findFirst({
      where: {
        id,
        userId // Ensure user can only see their own applications
      },
      include: {
        product: true,
        company: true,
        user: {
          select: { id: true, firstName: true, lastName: true, email: true }
        }
      }
    });

    if (!application) {
      throw new AppError('Application not found', 404);
    }

    res.json({ application });
  } catch (error) {
    next(error);
  }
};

// Create application
export const createApplication = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.userId;
    const { productId, companyId, amountRequested, purpose, projectDetails } = req.body;

    // Verify user has a company or create/link one
    let companyIdToUse = companyId;
    if (!companyIdToUse) {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { companyId: true }
      });

      if (!user?.companyId) {
        throw new AppError('Company information is required', 400);
      }

      companyIdToUse = user.companyId;
    }

    const application = await prisma.loanApplication.create({
      data: {
        applicationNumber: generateApplicationNumber(),
        userId,
        companyId: companyIdToUse,
        productId,
        amountRequested,
        purpose,
        projectDetails,
        status: 'DRAFT'
      },
      include: {
        product: true,
        company: true
      }
    });

    logger.info('New loan application created', {
      applicationId: application.id,
      applicationNumber: application.applicationNumber,
      userId,
      productId,
      amountRequested,
      status: application.status
    });

    res.status(201).json({
      message: 'Application created successfully',
      application
    });
  } catch (error) {
    next(error);
  }
};

// Update application
export const updateApplication = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;
    const updateData = req.body;

    // Check ownership
    const existing = await prisma.loanApplication.findFirst({
      where: { id, userId }
    });

    if (!existing) {
      throw new AppError('Application not found', 404);
    }

    // Only allow updates if status is DRAFT
    if (existing.status !== 'DRAFT') {
      throw new AppError('Cannot update submitted application', 400);
    }

    const application = await prisma.loanApplication.update({
      where: { id },
      data: updateData,
      include: {
        product: true,
        company: true
      }
    });

    logger.info('Loan application updated', {
      applicationId: id,
      applicationNumber: application.applicationNumber,
      userId,
      updatedFields: Object.keys(updateData)
    });

    res.json({
      message: 'Application updated successfully',
      application
    });
  } catch (error) {
    next(error);
  }
};

// Delete application
export const deleteApplication = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;

    // Check ownership and status
    const existing = await prisma.loanApplication.findFirst({
      where: { id, userId }
    });

    if (!existing) {
      throw new AppError('Application not found', 404);
    }

    // Only allow deletion if status is DRAFT
    if (existing.status !== 'DRAFT') {
      throw new AppError('Cannot delete submitted application', 400);
    }

    await prisma.loanApplication.delete({
      where: { id }
    });

    logger.info('Loan application deleted', {
      applicationId: id,
      applicationNumber: existing.applicationNumber,
      userId
    });

    res.json({
      message: 'Application deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
