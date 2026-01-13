import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../middlewares/errorHandler';
import { logger } from '../utils/logger';

const prisma = new PrismaClient();

// Get all events
export const getAllEvents = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { search, page = 1, limit = 10 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const where: any = { status: 'PUBLISHED' };

    if (search) {
      where.OR = [
        { title: { contains: String(search), mode: 'insensitive' } },
        { description: { contains: String(search), mode: 'insensitive' } }
      ];
    }

    const [events, total] = await Promise.all([
      prisma.event.findMany({
        where,
        orderBy: { eventDate: 'desc' },
        skip,
        take: Number(limit)
      }),
      prisma.event.count({ where })
    ]);

    res.json({
      events,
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

// Get upcoming events
export const getUpcomingEvents = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const now = new Date();

    const events = await prisma.event.findMany({
      where: {
        status: 'PUBLISHED',
        eventDate: {
          gte: now
        }
      },
      orderBy: { eventDate: 'asc' },
      take: 10
    });

    res.json({ events });
  } catch (error) {
    next(error);
  }
};

// Get event by slug
export const getEventBySlug = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { slug } = req.params;

    const event = await prisma.event.findUnique({
      where: { slug }
    });

    if (!event) {
      throw new AppError('Event not found', 404);
    }

    res.json({ event });
  } catch (error) {
    next(error);
  }
};
