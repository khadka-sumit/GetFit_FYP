import { Router } from 'express';
import { getAiHealth, getHealth, getReadiness } from '../controllers/healthController.js';

const router = Router();

router.get('/health', getHealth);
router.get('/ready', getReadiness);
router.get('/ai/health', getAiHealth);

export default router;
