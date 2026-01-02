import { HTTP_STATUS, ERROR_MESSAGES } from '../utils/constants.js';

const errorHandler = (err, req, res, next) => {
    let error = { ...err };
    error.message = err.message;

    // Log to console for dev
    console.error(err);

    // Mongoose bad ObjectId
    if (err.name === 'CastError') {
        const message = ERROR_MESSAGES.TASK_NOT_FOUND;
        error = { message, statusCode: HTTP_STATUS.NOT_FOUND };
    }

    // Mongoose duplicate key
    if (err.code === 11000) {
        const message = ERROR_MESSAGES.USER_EXISTS;
        error = { message, statusCode: HTTP_STATUS.CONFLICT };
    }

    // Mongoose validation error
    if (err.name === 'ValidationError') {
        const message = Object.values(err.errors).map((val) => val.message).join(', ');
        error = { message, statusCode: HTTP_STATUS.BAD_REQUEST };
    }

    res.status(error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: error.message || ERROR_MESSAGES.SERVER_ERROR,
    });
};

export default errorHandler;
