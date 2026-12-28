import { Response, Request } from 'express';

import { Prisma } from 'src/services/prisma';
import log from 'src/logger';

/**
 * @swagger
 * tags:
 *   name: Health
 *   description: Service health checks
 */

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Check service health
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Service is healthy.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/HealthStatus'
 */
export const serverHealth = async (_req: Request, res: Response) => {
    res.status(200).json({
        uptime: process.uptime(),
        message: 'OK',
        timestamp: Date.now(),
    });
};

/**
 * @swagger
 * /db-health:
 *   get:
 *     summary: Check database health
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Database is healthy.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/HealthStatus'
 *       503:
 *         description: Database is unavailable.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/HealthStatus'
 */
export const databaseHealthcheck = async (_req: Request, res: Response) => {
    try {
        await Prisma.health();
        res.status(200).json({
            uptime: process.uptime(),
            message: 'OK',
            timestamp: Date.now(),
            db: true,
        });
    } catch (error: unknown) {
        log.error({ err: error }, 'Database health check failed');
        res.status(503).json({
            uptime: process.uptime(),
            message: 'Database unavailable',
            timestamp: Date.now(),
            db: false,
        });
    }
};
