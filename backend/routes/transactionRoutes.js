import express from 'express';
import { transfer, deposit, withdraw, getTransactions } from '../controllers/transactionController.js';
import { authenticateUser } from '../middleware/auth.js';

const router = express.Router();

router.post('/transfer', authenticateUser, transfer);
router.post('/deposit', authenticateUser, deposit);
router.post('/withdraw', authenticateUser, withdraw);
router.get('/', authenticateUser, getTransactions);

export default router;
