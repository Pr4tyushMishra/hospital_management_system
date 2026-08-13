import ApiResponse from '../utils/apiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

export class BaseController {
  /**
   * @param {import('../services/base.service.js').BaseService} service
   */
  constructor(service) {
    this.service = service;

    // Bind methods to instance
    this.list = this.list.bind(this);
    this.getById = this.getById.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.delete = this.delete.bind(this);
  }

  list = asyncHandler(async (req, res) => {
    const filter = this.buildFilter(req);
    const populate = this.getPopulateOptions(req);
    const { data, meta } = await this.service.find(filter, req.query, populate);
    return ApiResponse.paginated(res, data, meta, `${this.service.resourceName} list retrieved`);
  });

  getById = asyncHandler(async (req, res) => {
    const populate = this.getPopulateOptions(req);
    const item = await this.service.findById(req.params.id, populate);
    return ApiResponse.success(res, item, `${this.service.resourceName} retrieved successfully`);
  });

  create = asyncHandler(async (req, res) => {
    const item = await this.service.create(req.body);
    return ApiResponse.created(res, item, `${this.service.resourceName} created successfully`);
  });

  update = asyncHandler(async (req, res) => {
    const item = await this.service.update(req.params.id, req.body);
    return ApiResponse.success(res, item, `${this.service.resourceName} updated successfully`);
  });

  delete = asyncHandler(async (req, res) => {
    await this.service.delete(req.params.id);
    return ApiResponse.success(res, null, `${this.service.resourceName} deleted successfully`);
  });

  buildFilter(req) {
    const filter = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }
    return filter;
  }

  getPopulateOptions(req) {
    return [];
  }
}

export default BaseController;
