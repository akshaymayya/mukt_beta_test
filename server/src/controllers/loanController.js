import { PrismaClient } from '@prisma/client';
import Decimal from 'decimal.js';
import { calculatePayoffPlan } from '../services/payoffEngine.js';

const prisma = new PrismaClient();

// @desc    Get all loans for a user
// @route   GET /api/v1/loans
// @access  Private
export const getLoans = async (req, res, next) => {
  try {
    const loans = await prisma.loan.findMany({
      where: { userId: req.user.id, isActive: true },
      orderBy: { createdAt: 'desc' }
    });

    res.json(loans);
  } catch (error) {
    next(error);
  }
};

// @desc    Add a new loan
// @route   POST /api/v1/loans
// @access  Private
export const addLoan = async (req, res, next) => {
  try {
    const { lenderName, principalOutstanding, interestRateAnnual, emiAmount, monthsRemaining } = req.body;

    const loan = await prisma.loan.create({
      data: {
        userId: req.user.id,
        lenderName,
        principalOutstanding: new Decimal(principalOutstanding),
        interestRateAnnual: new Decimal(interestRateAnnual),
        emiAmount: new Decimal(emiAmount),
        monthsRemaining: parseInt(monthsRemaining, 10),
      }
    });

    res.status(201).json(loan);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a loan
// @route   PUT /api/v1/loans/:id
// @access  Private
export const updateLoan = async (req, res, next) => {
  try {
    const { lenderName, principalOutstanding, interestRateAnnual, emiAmount, monthsRemaining } = req.body;
    
    // Ensure the user owns the loan
    const existingLoan = await prisma.loan.findFirst({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (!existingLoan) {
      res.status(404);
      throw new Error('Loan not found or unauthorized');
    }

    const updatedLoan = await prisma.loan.update({
      where: { id: req.params.id },
      data: {
        lenderName,
        principalOutstanding: new Decimal(principalOutstanding),
        interestRateAnnual: new Decimal(interestRateAnnual),
        emiAmount: new Decimal(emiAmount),
        monthsRemaining: parseInt(monthsRemaining, 10),
      }
    });

    res.json(updatedLoan);
  } catch (error) {
    next(error);
  }
};

// @desc    Soft Delete a loan
// @route   DELETE /api/v1/loans/:id
// @access  Private
export const deleteLoan = async (req, res, next) => {
  try {
    // Ensure the user owns the loan
    const existingLoan = await prisma.loan.findFirst({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (!existingLoan) {
      res.status(404);
      throw new Error('Loan not found or unauthorized');
    }

    await prisma.loan.update({
      where: { id: req.params.id },
      data: { isActive: false }
    });

    res.json({ message: 'Loan removed' });
  } catch (error) {
    next(error);
  }
};

// @desc    Calculate payoff plan based on strategy
// @route   POST /api/v1/loans/planner
// @access  Private
export const calculatePlan = async (req, res, next) => {
  try {
    const { strategy, extraPayment } = req.body;
    
    // Get all active loans for user
    const loans = await prisma.loan.findMany({
      where: { userId: req.user.id, isActive: true },
    });

    if (!loans || loans.length === 0) {
      res.status(400);
      throw new Error('No active loans found to calculate payoff plan');
    }

    const plan = calculatePayoffPlan(loans, extraPayment, strategy);
    res.json(plan);
  } catch (error) {
    next(error);
  }
};
