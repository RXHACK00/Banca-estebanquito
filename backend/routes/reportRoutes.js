import express from 'express';
import { getReports } from '../controllers/reportController.js';
import { authenticateUser } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticateUser, getReports);

export default router;
