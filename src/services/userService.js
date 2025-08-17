import apiService from './api';
import { API_CONFIG } from './apiConfig';

class UserService {
  async getUsers(page = 1, limit = API_CONFIG.DEFAULT_PAGE_SIZE, search = '') {
    try {
      // For demo purposes using JSONPlaceholder which doesn't support pagination
      // In real API, you'd use: { _page: page, _limit: limit, q: search }
      const response = await apiService.get(API_CONFIG.ENDPOINTS.USERS);
      
      // Simulate pagination and search on client side for demo
      let filteredData = response.data;
      
      if (search) {
        filteredData = response.data.filter(user => 
          user.name.toLowerCase().includes(search.toLowerCase()) ||
          user.email.toLowerCase().includes(search.toLowerCase())
        );
      }
      
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedData = filteredData.slice(startIndex, endIndex);
      
      return {
        data: paginatedData,
        pagination: {
          currentPage: page,
          pageSize: limit,
          totalItems: filteredData.length,
          totalPages: Math.ceil(filteredData.length / limit)
        }
      };
    } catch (error) {
      throw new Error(`Failed to fetch users: ${error.message}`);
    }
  }

  async getUserById(id) {
    try {
      const response = await apiService.get(`${API_CONFIG.ENDPOINTS.USERS}/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch user: ${error.message}`);
    }
  }
}

export default new UserService();