import express from 'express';
import authMiddlware from '../middlware/authMiddlware.js'
import { dashBoardAdmin } from '../controllers/Dashboard.js';

const router = express.Router();

router.get('/fatch', authMiddlware, dashBoardAdmin);

export default router;