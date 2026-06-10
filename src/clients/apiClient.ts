import { APIRequestContext } from '@playwright/test';

export class ApiClient {
  constructor(private request: APIRequestContext) {}

  async getUsers() {
    const response = await this.request.get('/api/users');
    return response.json();
  }

  async createUser(data: { name: string; email: string }) {
    const response = await this.request.post('/api/users', { data });
    return response.json();
  }

  async deleteUser(id: number) {
    const response = await this.request.delete(`/api/users/${id}`);
    return response.status();
  }
}