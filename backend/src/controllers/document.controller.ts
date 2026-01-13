import { Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../middlewares/errorHandler';
import { AuthRequest } from '../middlewares/auth.middleware';
import path from 'path';
import fs from 'fs/promises';
import crypto from 'crypto';
import { logger } from '../utils/logger';

const prisma = new PrismaClient();

// Get all documents
export const getAllDocuments = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { category, search, page = 1, limit = 20 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const where: any = { isPublic: true };

    if (category) {
      where.category = category;
    }

    if (search) {
      where.OR = [
        { title: { contains: String(search), mode: 'insensitive' } },
        { description: { contains: String(search), mode: 'insensitive' } }
      ];
    }

    const [documents, total] = await Promise.all([
      prisma.document.findMany({
        where,
        select: {
          id: true,
          title: true,
          titleEn: true,
          description: true,
          fileName: true,
          fileType: true,
          fileSize: true,
          category: true,
          downloadsCount: true,
          createdAt: true
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: Number(limit)
      }),
      prisma.document.count({ where })
    ]);

    res.json({
      documents,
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

// Get document by ID
export const getDocumentById = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const document = await prisma.document.findUnique({
      where: { id },
      include: {
        uploadedBy: {
          select: { id: true, firstName: true, lastName: true }
        }
      }
    });

    if (!document) {
      throw new AppError('Document not found', 404);
    }

    // Enforce access control: only public documents or owner/admin can view metadata
    if (!document.isPublic) {
      const user = req.user;
      const isOwner = user && user.userId === (document as any).uploadedById;
      const isAdmin = user && user.role === 'ADMIN';
      if (!isOwner && !isAdmin) {
        throw new AppError('Forbidden: Document not public', 403);
      }
    }

    res.json({ document });
  } catch (error) {
    next(error);
  }
};

// Download document
export const downloadDocument = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const document = await prisma.document.findUnique({
      where: { id }
    });

    if (!document) {
      throw new AppError('Document not found', 404);
    }

    // Access control: allow download if public, else require owner/admin
    if (!document.isPublic) {
      const user = req.user;
      const isOwner = user && user.userId === (document as any).uploadedById;
      const isAdmin = user && user.role === 'ADMIN';
      if (!isOwner && !isAdmin) {
        throw new AppError('Forbidden: Document not public', 403);
      }
    }

    // Increment download count
    await prisma.document.update({
      where: { id },
      data: { downloadsCount: { increment: 1 } }
    });

    // Send file (prevent path traversal; serve only under uploads/documents)
    const safeBase = path.join(process.cwd(), 'uploads', 'documents');
    const absolutePath = path.join(process.cwd(), document.filePath);
    if (!absolutePath.startsWith(safeBase)) {
      throw new AppError('Invalid file path', 400);
    }
    res.download(absolutePath, path.basename(document.fileName));
  } catch (error) {
    next(error);
  }
};

// Upload document
export const uploadDocument = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { title, titleEn, description, category, isPublic } = req.body;
    const userId = req.user!.userId;

    if (!req.files || !req.files.file) {
      throw new AppError('No file uploaded', 400);
    }

    const file: any = req.files.file;
    const uploadDir = process.env.UPLOAD_DIR || './uploads/documents';
    const allowedTypes = ['application/pdf', 'image/png', 'image/jpeg'];
    if (!allowedTypes.includes(file.mimetype)) {
      throw new AppError('Unsupported file type', 415);
    }

    // Generate safe random filename and sanitize original name
    const randomName = crypto.randomBytes(16).toString('hex');
    const safeOriginal = path.basename(file.name).replace(/[^a-zA-Z0-9._-]/g, '_');
    const fileName = `${Date.now()}-${randomName}-${safeOriginal}`;
    const filePath = path.join(uploadDir, fileName);

    // Ensure upload directory exists
    await fs.mkdir(uploadDir, { recursive: true });

    // Save file
    await file.mv(filePath);

    // Create document record
    const document = await prisma.document.create({
      data: {
        title,
        titleEn,
        description,
        fileName: safeOriginal,
        filePath: `uploads/documents/${fileName}`,
        fileType: file.mimetype,
        fileSize: file.size,
        category,
        isPublic: isPublic === 'true' || isPublic === true,
        uploadedById: userId
      }
    });

    logger.info('Document uploaded', {
      documentId: document.id,
      userId,
      fileType: document.fileType,
      fileSize: document.fileSize,
      isPublic: document.isPublic,
    });

    res.status(201).json({
      message: 'Document uploaded successfully',
      document
    });
  } catch (error) {
    next(error);
  }
};
