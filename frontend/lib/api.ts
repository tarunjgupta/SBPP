import axios, { AxiosInstance, AxiosError } from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8001';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.client.interceptors.request.use(
      (config) => {
        if (typeof window !== 'undefined') {
          const token = localStorage.getItem('token');
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          if (typeof window !== 'undefined') {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
          }
        }
        return Promise.reject(error);
      }
    );
  }

  async register(data: { name: string; email: string; password: string; companyName?: string; companyEmail?: string }) {
    const response = await this.client.post('/api/auth/register', data);
    return response.data;
  }

  async login(data: { email: string; password: string }) {
    const response = await this.client.post('/api/auth/login', data);
    return response.data;
  }

  async getProfile() {
    const response = await this.client.get('/api/auth/me');
    return response.data;
  }

  async getDeals(params?: { category?: string; accessLevel?: string; search?: string }) {
    const response = await this.client.get('/api/deals', { params });
    return response.data;
  }

  async getDealById(id: string) {
    const response = await this.client.get(`/api/deals/${id}`);
    return response.data;
  }

  async claimDeal(data: { dealId: string; companyEmail?: string }) {
    const response = await this.client.post('/api/claims', data);
    return response.data;
  }

  async getClaims() {
    const response = await this.client.get('/api/claims');
    return response.data;
  }

  async updateProfile(data: { name?: string; companyName?: string; companyEmail?: string }) {
    const response = await this.client.put('/api/users/profile', data);
    return response.data;
  }
}

export const api = new ApiClient();
export default api;