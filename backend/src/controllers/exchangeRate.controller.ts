import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Get current exchange rates
export const getCurrentRates = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Get latest rates for each currency
    const rates = await prisma.exchangeRate.findMany({
      where: {
        effectiveDate: {
          gte: today
        }
      },
      orderBy: {
        currencyCode: 'asc'
      },
      distinct: ['currencyCode']
    });

    // If no rates for today, get latest available
    if (rates.length === 0) {
      const latestRates = await prisma.$queryRaw`
        SELECT DISTINCT ON (currency_code) *
        FROM exchange_rates
        ORDER BY currency_code, effective_date DESC
      `;

      return res.json({ rates: latestRates, date: new Date() });
    }

    res.json({ rates, date: today });
  } catch (error) {
    next(error);
  }
};

// Calculate exchange
export const calculateExchange = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { from, to, amount } = req.query;

    if (!from || !to || !amount) {
      return res.status(400).json({ error: 'Missing required parameters' });
    }

    const fromCurrency = String(from).toUpperCase();
    const toCurrency = String(to).toUpperCase();
    const amountNum = Number(amount);

    // Get latest rates
    const fromRate = await prisma.exchangeRate.findFirst({
      where: { currencyCode: fromCurrency },
      orderBy: { effectiveDate: 'desc' }
    });

    const toRate = await prisma.exchangeRate.findFirst({
      where: { currencyCode: toCurrency },
      orderBy: { effectiveDate: 'desc' }
    });

    if (!fromRate || !toRate) {
      return res.status(404).json({ error: 'Currency rate not found' });
    }

    // Calculate conversion
    const fromMidRate = Number(fromRate.midRate || fromRate.buyRate);
    const toMidRate = Number(toRate.midRate || toRate.buyRate);
    
    const result = (amountNum * fromMidRate) / toMidRate;

    res.json({
      from: fromCurrency,
      to: toCurrency,
      amount: amountNum,
      result: result.toFixed(2),
      rate: (fromMidRate / toMidRate).toFixed(4),
      date: fromRate.effectiveDate
    });
  } catch (error) {
    next(error);
  }
};

// Get historical rates
export const getHistoricalRates = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { currency, startDate, endDate, limit = 30 } = req.query;

    const where: any = {};

    if (currency) {
      where.currencyCode = String(currency).toUpperCase();
    }

    if (startDate) {
      where.effectiveDate = { gte: new Date(String(startDate)) };
    }

    if (endDate) {
      where.effectiveDate = {
        ...where.effectiveDate,
        lte: new Date(String(endDate))
      };
    }

    const rates = await prisma.exchangeRate.findMany({
      where,
      orderBy: { effectiveDate: 'desc' },
      take: Number(limit)
    });

    res.json({ rates });
  } catch (error) {
    next(error);
  }
};
