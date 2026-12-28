import { Course } from '@prisma/client';
import { Response, Request } from 'express';
import { validationResult } from 'express-validator';

import { BAD_REQUEST, UNAUTHORIZED } from 'src/constants';
import { IAuthRequest } from 'src/interface/request';
import {
    createCourse,
    readAllCourse,
    readCourseById,
    updateCourse,
} from 'src/model/course';

export const getAllCourseController = async (req: Request, res: Response) => {
    const courses = await readAllCourse();
    req.log.info(
        { event: 'course.listed', courseCount: courses.length },
        'Courses listed'
    );
    res.status(200).json({ courses });
};

export const getCourseController = async (req: Request, res: Response) => {
    const result = validationResult(req);
    if (!result.isEmpty()) {
        res.status(400).json({ errcode: BAD_REQUEST, message: result.array() });
        return;
    }

    const id = req.params['id'];
    const course = await readCourseById(id as string);
    req.log.info(
        { event: 'course.retrieved', courseId: id, found: course !== null },
        'Course retrieved'
    );
    res.status(200).json({ course });
};

export const postCourseController = async (
    req: IAuthRequest,
    res: Response
) => {
    const result = validationResult(req);
    if (!result.isEmpty()) {
        res.status(400).json({ errcode: BAD_REQUEST, message: result.array() });
        return;
    }
    if (req?.user?.role != 'INSTRUCTOR') {
        req.log.warn(
            {
                event: 'course.create_denied',
                actorId: req.user?.id,
                actorRole: req.user?.role,
            },
            'Course creation denied'
        );
        res.status(400).json({
            errcode: UNAUTHORIZED,
            message: 'Acces restricted',
        });
        return;
    }

    const data = req.body;
    const newCourse: Partial<Course> = {
        title: data.title,
        description: data.description,
        price: data.price,
        intructor_id: req?.user?.id,
    };
    const course = await createCourse(newCourse as Course);
    req.log.info(
        {
            event: 'course.created',
            courseId: course.id,
            actorId: req.user?.id,
        },
        'Course created'
    );
    res.status(200).json({ course });
};

export const patchCourseController = async (
    req: IAuthRequest,
    res: Response
) => {
    const result = validationResult(req);
    if (!result.isEmpty()) {
        res.status(400).json({ errcode: BAD_REQUEST, message: result.array() });
        return;
    }
    if (req?.user?.role != 'INSTRUCTOR') {
        req.log.warn(
            {
                event: 'course.update_denied',
                courseId: req.body.id,
                actorId: req.user?.id,
                actorRole: req.user?.role,
            },
            'Course update denied'
        );
        res.status(400).json({
            errcode: UNAUTHORIZED,
            message: 'Acces restricted',
        });
        return;
    }

    const data = req.body;
    const updatedCourse: Partial<Course> = {
        id: data.id,
        title: data.title,
        description: data.description,
        price: data.price,
    };

    const course = await updateCourse(updatedCourse as Course);
    req.log.info(
        {
            event: 'course.updated',
            courseId: course.id,
            actorId: req.user?.id,
        },
        'Course updated'
    );
    res.status(200).json({ course });
};
