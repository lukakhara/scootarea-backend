import type { Request, Response } from 'express';
import { register } from '../config/prometheus.js';

export const getMetrics = async (_req: Request, res: Response) => {
  res.set('Content-Type', register.contentType);
  res.send(await register.metrics());
};