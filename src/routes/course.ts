import { Router } from 'express';

import {
    getAllCourseController,
    getCourseController,
    patchCourseController,
    postCourseController,
} from 'src/controller/course';
import {
    getCourseSchema,
    patchCourseSchema,
    postCourseSchema,
} from 'src/schema/course';

const courseRouter = Router();

/**
 * @swagger
 * tags:
 *   name: Courses
 *   description: Course discovery and management
 */

/**
 * @swagger
 * /api/course:
 *   get:
 *     summary: List courses
 *     tags: [Courses]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Courses returned successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required: [courses]
 *               properties:
 *                 courses:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Course'
 *       401:
 *         description: Missing or invalid bearer token.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 */
courseRouter.get('/', getAllCourseController);

/**
 * @swagger
 * /api/course/{id}:
 *   get:
 *     summary: Get a course by ID
 *     tags: [Courses]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Course ID.
 *     responses:
 *       200:
 *         description: Course returned successfully, or null if no course has that ID.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required: [course]
 *               properties:
 *                 course:
 *                   allOf:
 *                     - $ref: '#/components/schemas/Course'
 *                   nullable: true
 *       400:
 *         description: Invalid course ID.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 *       401:
 *         description: Missing or invalid bearer token.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 */
courseRouter.get('/:id', getCourseSchema, getCourseController);

/**
 * @swagger
 * /api/course:
 *   post:
 *     summary: Create a course
 *     tags: [Courses]
 *     security:
 *       - bearerAuth: []
 *     description: Requires a valid JWT for a user with the INSTRUCTOR role.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CourseInput'
 *     responses:
 *       200:
 *         description: Course created successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required: [course]
 *               properties:
 *                 course:
 *                   $ref: '#/components/schemas/Course'
 *       400:
 *         description: Invalid course data or user is not an instructor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 *       401:
 *         description: Missing or invalid bearer token.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 */
courseRouter.post('/', postCourseSchema, postCourseController);

/**
 * @swagger
 * /api/course:
 *   patch:
 *     summary: Update a course
 *     tags: [Courses]
 *     security:
 *       - bearerAuth: []
 *     description: Requires a valid JWT for a user with the INSTRUCTOR role.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CourseUpdate'
 *     responses:
 *       200:
 *         description: Course updated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required: [course]
 *               properties:
 *                 course:
 *                   $ref: '#/components/schemas/Course'
 *       400:
 *         description: Invalid course data or user is not an instructor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 *       401:
 *         description: Missing or invalid bearer token.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 */
courseRouter.patch('/', patchCourseSchema, patchCourseController);

export default courseRouter;
