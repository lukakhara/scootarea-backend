import { Router } from 'express';
import { getMetrics } from '../controller/metrics.controller';

const router = Router();
router.get('/', getMetrics);

export default router;