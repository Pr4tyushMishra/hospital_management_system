export class PaginationHelper {
  static parse(query = {}) {
    const page = Math.max(1, parseInt(query.page || '1', 10));
    const limit = Math.min(100, Math.max(1, parseInt(query.limit || '20', 10)));
    const skip = (page - 1) * limit;

    let sort = { createdAt: -1 };
    if (query.sort) {
      if (typeof query.sort === 'string') {
        const sortFields = query.sort.split(',');
        sort = sortFields.reduce((acc, field) => {
          if (field.startsWith('-')) {
            acc[field.substring(1)] = -1;
          } else {
            acc[field] = 1;
          }
          return acc;
        }, {});
      } else if (typeof query.sort === 'object') {
        sort = query.sort;
      }
    }

    return { page, limit, skip, sort };
  }

  static getMeta(total, page, limit) {
    const totalPages = Math.ceil(total / limit);
    return {
      total,
      page,
      limit,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    };
  }
}

export default PaginationHelper;
