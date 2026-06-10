import { APIRequestContext } from '@playwright/test';

// All user-related API calls
export async function loginViaApi(
  request: APIRequestContext,
  email: string,
  password: string
) {
  const response = await request.post('/api/login', {
    data: { email, password },
  });
  return response.json();
}

export async function registerViaApi(
  request: APIRequestContext,
  name: string,
  email: string
) {
  const response = await request.post('/api/register', {
    data: { name, email },
  });
  return response.json();
}