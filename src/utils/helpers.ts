// General reusable helper functions

export function generateEmail(): string {
  const timestamp = Date.now();
  return `testuser_${timestamp}@demo.com`;
}

export function generateUsername(): string {
  return `user_${Math.random().toString(36).substring(2, 8)}`;
}

export function wait(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}