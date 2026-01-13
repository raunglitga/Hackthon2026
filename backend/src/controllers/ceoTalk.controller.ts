import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Get all CEO Talks
export const getAllCEOTalks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { search, page = 1, limit = 9 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const where: any = { status: 'PUBLISHED' };

    if (search) {
      where.OR = [
        { title: { contains: String(search), mode: 'insensitive' } },
        { companyName: { contains: String(search), mode: 'insensitive' } }
      ];
    }

    const [ceoTalks, total] = await Promise.all([
      prisma.cEOTalk.findMany({
        where,
        orderBy: { publishedAt: 'desc' },
        skip: (Number(req.query.page || 1) - 1) * Number(req.query.limit || 10),
        take: Number(req.query.limit || 10)
      }),
      prisma.cEOTalk.count({ where })
    ]);

    res.json({
      ceoTalks: articles,
      pagination: {
        page: Number(req.query.page || 1),
        limit: Number(req.query.limit || 10),
        total,
        totalPages: Math.ceil(total / Number(req.query.limit || 10))
      }
    });
  } catch (error) {
    next(error);
  }
};
