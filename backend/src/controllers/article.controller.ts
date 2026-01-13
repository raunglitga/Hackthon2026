import { Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { AppError } from '../middlewares/errorHandler';
import { AuthRequest } from '../middlewares/auth.middleware';

const prisma = new PrismaClient();

// Get all articles
export const getAllArticles = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { category, search, page = 1, limit = 10, status = 'PUBLISHED' } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const where: any = {};

    // Only show published articles for non-admin users
    if (!req.user || req.user.role !== 'ADMIN') {
      where.status = 'PUBLISHED';
    } else if (status) {
      where.status = status;
    }

    if (category) {
      where.category = { slug: category };
    }

    if (search) {
      where.OR = [
        { title: { contains: String(search), mode: 'insensitive' } },
        { content: { contains: String(search), mode: 'insensitive' } }
      ];
    }

    const [articles, total] = await Promise.all([
      prisma.article.findMany({
        where,
        include: {
          category: {
            select: { id: true, name: true, slug: true }
          },
          author: {
            select: { id: true, firstName: true, lastName: true, email: true }
          }
        },
        orderBy: { publishedAt: 'desc' },
        skip,
        take: Number(limit)
      }),
      prisma.article.count({ where })
    ]);

    res.json({
      articles,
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

// Get article categories
export const getCategories = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const categories = await prisma.articleCategory.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
      include: {
        _count: {
          select: { articles: true }
        }
      }
    });

    res.json({ categories });
  } catch (error) {
    next(error);
  }
};

// Get featured articles
export const getFeaturedArticles = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const articles = await prisma.article.findMany({
      where: { status: 'PUBLISHED', isFeatured: true },
      include: {
        category: {
          select: { id: true, name: true, slug: true }
        },
        author: {
          select: { id: true, firstName: true, lastName: true }
        }
      },
      orderBy: { publishedAt: 'desc' },
      take: 6
    });

    res.json({ articles });
  } catch (error) {
    next(error);
  }
};

// Get article by slug
export const getArticleBySlug = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { slug } = req.params;

    const article = await prisma.article.findUnique({
      where: { slug },
      include: {
        category: {
          select: { id: true, name: true, slug: true }
        },
        author: {
          select: { id: true, firstName: true, lastName: true, email: true }
        }
      }
    });

    if (!article) {
      throw new AppError('Article not found', 404);
    }

    // Increment view count
    await prisma.article.update({
      where: { id: article.id },
      data: { views: { increment: 1 } }
    });

    res.json({ article });
  } catch (error) {
    next(error);
  }
};

// Create article
export const createArticle = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const articleData = req.body;
    const authorId = req.user!.userId;

    const article = await prisma.article.create({
      data: {
        ...articleData,
        authorId
      },
      include: {
        category: true,
        author: {
          select: { id: true, firstName: true, lastName: true }
        }
      }
    });

    res.status(201).json({
      message: 'Article created successfully',
      article
    });
  } catch (error) {
    next(error);
  }
};

// Update article
export const updateArticle = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const articleData = req.body;

    const article = await prisma.article.update({
      where: { id },
      data: articleData,
      include: {
        category: true,
        author: {
          select: { id: true, firstName: true, lastName: true }
        }
      }
    });

    res.json({
      message: 'Article updated successfully',
      article
    });
  } catch (error) {
    next(error);
  }
};

// Delete article
export const deleteArticle = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    await prisma.article.delete({
      where: { id }
    });

    res.json({
      message: 'Article deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
