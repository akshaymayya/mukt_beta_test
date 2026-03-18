import express from 'express';
import { getLoans, addLoan, updateLoan, deleteLoan, calculatePlan } from '../controllers/loanController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/planner').post(protect, calculatePlan);

router.route('/')
  .get(protect, getLoans)
  .post(protect, addLoan);

router.route('/:id')
  .put(protect, updateLoan)
  .delete(protect, deleteLoan);

export default router;
