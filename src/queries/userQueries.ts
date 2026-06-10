import { Client } from 'pg';

// All DB queries related to users
export async function getUserByEmail(client: Client, email: string) {
  const result = await client.query(
    'SELECT * FROM users WHERE email = $1',
    [email]
  );
  return result.rows[0] || null;
}

export async function getAllActiveUsers(client: Client) {
  const result = await client.query(
    'SELECT * FROM users WHERE status = $1',
    ['active']
  );
  return result.rows;
}

export async function deleteUserByEmail(client: Client, email: string) {
  await client.query(
    'DELETE FROM users WHERE email = $1',
    [email]
  );
}