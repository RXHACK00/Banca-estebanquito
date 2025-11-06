import express from 'express';
import { requestLoan, getLoans } from '../controllers/loanController.js';
import { authenticateUser } from '../middleware/auth.js';

const router = express.Router();

router.post('/request', authenticateUser, requestLoan);
router.get('/', authenticateUser, getLoans);

export default router;
