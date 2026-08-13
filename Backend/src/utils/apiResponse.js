import { HTTP_STATUS } from '../config/constants.js';

export class ApiResponse {
  static success(res, data = null, message = 'Success', statusCode = HTTP_STATUS.OK, meta = null) {
    const payload = {
      success: true,
      message,
      data,
    };

    if (meta) {
      payload.meta = meta;
    }

    return res.status(statusCode).json(payload);
  }

  static created(res, data = null, message = 'Resource created successfully') {
    return this.success(res, data, message, HTTP_STATUS.CREATED);
  }

  static noContent(res) {
    return res.status(HTTP_STATUS.NO_CONTENT).send();
  }

  static paginated(res, data = [], pagination = {}, message = 'Data retrieved successfully') {
    return res.status(HTTP_STATUS.OK).json({
      success: true,
      message,
      data,
      meta: {
        page: Number(pagination.page) || 1,
        limit: Number(pagination.limit) || 20,
        total: Number(pagination.total) || data.length,
        totalPages: Math.ceil((Number(pagination.total) || data.length) / (Number(pagination.limit) || 20)),
        hasNextPage: Boolean(pagination.hasNextPage),
        hasPrevPage: Boolean(pagination.hasPrevPage),
      },
    });
  }
}

export default ApiResponse;
