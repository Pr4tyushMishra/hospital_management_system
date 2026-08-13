import { NotFoundError } from '../utils/apiError.js';
import { PaginationHelper } from '../utils/pagination.js';

export class BaseService {
  /**
   * @param {import('mongoose').Model} model - Mongoose Model
   * @param {string} resourceName - Human-readable resource name for error messages
   */
  constructor(model, resourceName = 'Resource') {
    this.model = model;
    this.resourceName = resourceName;
  }

  async find(filter = {}, query = {}, populateOptions = []) {
    const { page, limit, skip, sort } = PaginationHelper.parse(query);

    let mongoQuery = this.model.find(filter).sort(sort).skip(skip).limit(limit);

    if (populateOptions && populateOptions.length > 0) {
      populateOptions.forEach((pop) => {
        mongoQuery = mongoQuery.populate(pop);
      });
    }

    const [data, total] = await Promise.all([
      mongoQuery.exec(),
      this.model.countDocuments(filter),
    ]);

    const meta = PaginationHelper.getMeta(total, page, limit);

    return { data, meta };
  }

  async findById(id, populateOptions = []) {
    let query = this.model.findById(id);

    if (populateOptions && populateOptions.length > 0) {
      populateOptions.forEach((pop) => {
        query = query.populate(pop);
      });
    }

    const item = await query.exec();
    if (!item) {
      throw new NotFoundError(this.resourceName);
    }

    return item;
  }

  async findOne(filter = {}, populateOptions = []) {
    let query = this.model.findOne(filter);

    if (populateOptions && populateOptions.length > 0) {
      populateOptions.forEach((pop) => {
        query = query.populate(pop);
      });
    }

    return query.exec();
  }

  async create(data) {
    const item = new this.model(data);
    return item.save();
  }

  async update(id, data, options = { new: true, runValidators: true }) {
    const item = await this.model.findByIdAndUpdate(id, data, options);
    if (!item) {
      throw new NotFoundError(this.resourceName);
    }
    return item;
  }

  async delete(id) {
    const item = await this.model.findByIdAndDelete(id);
    if (!item) {
      throw new NotFoundError(this.resourceName);
    }
    return item;
  }

  async count(filter = {}) {
    return this.model.countDocuments(filter);
  }
}

export default BaseService;
