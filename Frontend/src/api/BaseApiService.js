import apiClient from './client';
import { ApiError } from '../core/AppError';
import { storageService } from '../core/StorageService';

/**
 * BaseApiService — Abstract Base Class (OOP) for all Domain Services
 * Encapsulates standard CRUD, URL construction, error catching, and mock fallback execution.
 */
export class BaseApiService {
  constructor(endpoint, mockStorage = [], entityName = 'Resource') {
    this.endpoint = endpoint;
    this.mockData = [...mockStorage];
    this.entityName = entityName;
    this.useMock = import.meta.env.VITE_ENABLE_MOCK_FALLBACK === 'true';
  }

  _isMockSession() {
    const token = storageService.get('access_token');
    return this.useMock && typeof token === 'string' && token.startsWith('mock_token_');
  }

  _buildQuery(params = {}) {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        query.append(key, value);
      }
    });
    const queryString = query.toString();
    return queryString ? `?${queryString}` : '';
  }

  async list(params = {}) {
    // If mock session, bypass network directly
    if (this._isMockSession()) {
      return this._getMockList(params);
    }

    try {
      const query = this._buildQuery(params);
      const response = await apiClient.get(`${this.endpoint}${query}`);
      return response;
    } catch (error) {
      if (this.useMock) {
        return this._getMockList(params);
      }
      throw error;
    }
  }

  _getMockList(params = {}) {
    let filtered = [...this.mockData];
    if (params.search) {
      const s = params.search.toLowerCase();
      filtered = filtered.filter((item) =>
        JSON.stringify(item).toLowerCase().includes(s)
      );
    }
    if (params.status) {
      filtered = filtered.filter((item) => item.status === params.status);
    }
    if (params.departmentId) {
      filtered = filtered.filter(
        (item) => item.departmentId?._id === params.departmentId || item.departmentId === params.departmentId
      );
    }
    const page = Number(params.page) || 1;
    const limit = Number(params.limit) || 20;
    const total = filtered.length;
    const start = (page - 1) * limit;
    const data = filtered.slice(start, start + limit);
    return {
      success: true,
      data,
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
      message: `${this.entityName} list retrieved (mock mode)`,
    };
  }

  async getById(id) {
    if (this._isMockSession()) {
      return this._getMockById(id);
    }

    try {
      const response = await apiClient.get(`${this.endpoint}/${id}`);
      return response;
    } catch (error) {
      if (this.useMock) {
        return this._getMockById(id);
      }
      throw error;
    }
  }

  _getMockById(id) {
    const found = this.mockData.find((item) => item._id === id || item.id === id);
    if (found) {
      return { success: true, data: found, message: `${this.entityName} fetched (mock)` };
    }
    throw new ApiError(`${this.entityName} not found with id ${id}`, 404);
  }

  async create(payload) {
    if (this._isMockSession()) {
      return this._createMock(payload);
    }

    try {
      const response = await apiClient.post(this.endpoint, payload);
      return response;
    } catch (error) {
      if (this.useMock) {
        return this._createMock(payload);
      }
      throw error;
    }
  }

  _createMock(payload) {
    const newItem = {
      _id: `${this.entityName.toLowerCase().replace(/\s+/g, '')}_${Date.now()}`,
      ...payload,
      createdAt: new Date().toISOString(),
      status: payload.status || 'active',
    };
    this.mockData.unshift(newItem);
    return { success: true, data: newItem, message: `${this.entityName} created successfully (mock)` };
  }

  async update(id, payload) {
    if (this._isMockSession()) {
      return this._updateMock(id, payload);
    }

    try {
      const response = await apiClient.put(`${this.endpoint}/${id}`, payload);
      return response;
    } catch (error) {
      if (this.useMock) {
        return this._updateMock(id, payload);
      }
      throw error;
    }
  }

  async patch(id, payload) {
    if (this._isMockSession()) {
      return this._updateMock(id, payload);
    }

    try {
      const response = await apiClient.patch(`${this.endpoint}/${id}`, payload);
      return response;
    } catch (error) {
      if (this.useMock) {
        return this._updateMock(id, payload);
      }
      throw error;
    }
  }

  _updateMock(id, payload) {
    const idx = this.mockData.findIndex((i) => i._id === id || i.id === id);
    if (idx !== -1) {
      this.mockData[idx] = { ...this.mockData[idx], ...payload, updatedAt: new Date().toISOString() };
      return { success: true, data: this.mockData[idx], message: `${this.entityName} updated (mock)` };
    }
    throw new ApiError(`${this.entityName} not found`, 404);
  }

  async delete(id) {
    if (this._isMockSession()) {
      return this._deleteMock(id);
    }

    try {
      const response = await apiClient.delete(`${this.endpoint}/${id}`);
      return response;
    } catch (error) {
      if (this.useMock) {
        return this._deleteMock(id);
      }
      throw error;
    }
  }

  _deleteMock(id) {
    const idx = this.mockData.findIndex((i) => i._id === id || i.id === id);
    if (idx !== -1) {
      const deleted = this.mockData.splice(idx, 1)[0];
      return { success: true, data: deleted, message: `${this.entityName} deleted (mock)` };
    }
    throw new ApiError(`${this.entityName} not found`, 404);
  }
}

export default BaseApiService;
