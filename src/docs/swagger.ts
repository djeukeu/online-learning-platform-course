import path from 'path';
import swaggerJsdoc from 'swagger-jsdoc';

const swaggerOptions: swaggerJsdoc.Options = {
    definition: {
        openapi: '3.0.3',
        info: {
            title: 'Online Learning Platform Course API',
            version: '1.0.0',
            description: 'API for retrieving and managing courses.',
        },
        servers: [{ url: '/' }],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
            schemas: {
                Course: {
                    type: 'object',
                    required: [
                        'id',
                        'title',
                        'description',
                        'price',
                        'intructor_id',
                        'createdAt',
                        'updatedAt',
                    ],
                    properties: {
                        id: { type: 'string' },
                        title: { type: 'string' },
                        description: { type: 'string' },
                        price: {
                            type: 'string',
                            description: 'Decimal price.',
                            example: '19.99',
                        },
                        intructor_id: {
                            type: 'string',
                            description:
                                'ID of the instructor who owns the course.',
                        },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' },
                    },
                },
                CourseInput: {
                    type: 'object',
                    required: ['title', 'description', 'price'],
                    properties: {
                        title: { type: 'string' },
                        description: { type: 'string' },
                        price: {
                            type: 'string',
                            pattern: '^\\d+(\\.\\d+)?$',
                            example: '19.99',
                        },
                    },
                },
                CourseUpdate: {
                    type: 'object',
                    required: ['id'],
                    properties: {
                        id: { type: 'string' },
                        title: { type: 'string' },
                        description: { type: 'string' },
                        price: {
                            type: 'string',
                            pattern: '^\\d+(\\.\\d+)?$',
                            example: '19.99',
                        },
                    },
                },
                ApiError: {
                    type: 'object',
                    required: ['errcode', 'message'],
                    properties: {
                        errcode: { type: 'string' },
                        message: {
                            oneOf: [
                                { type: 'string' },
                                {
                                    type: 'array',
                                    items: { type: 'object' },
                                },
                            ],
                        },
                    },
                },
                HealthStatus: {
                    type: 'object',
                    required: ['uptime', 'message', 'timestamp'],
                    properties: {
                        uptime: { type: 'number' },
                        message: { type: 'string' },
                        timestamp: { type: 'integer', format: 'int64' },
                        db: { type: 'boolean' },
                    },
                },
            },
        },
    },
    apis: [path.join(__dirname, '..', 'routes', '*.{ts,js}')],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

export default swaggerSpec;
