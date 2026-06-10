import { Client } from 'pg';

export async function createDbClient(): Promise<Client> {
  const client = new Client({
    host:     process.env.DB_HOST     || 'localhost',
    port:     Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME     || 'demo_db',
    user:     process.env.DB_USER     || 'postgres',
    password: process.env.DB_PASSWORD || 'password',
  });
  await client.connect();
  return client;
}

export async function queryDb(client: Client, sql: string, params: any[] = []) {
  const result = await client.query(sql, params);
  return result.rows;
}