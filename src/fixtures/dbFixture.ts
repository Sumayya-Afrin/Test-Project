import { test as base } from 'playwright-bdd';  // ← change this line!
import { Client } from 'pg';
import { createDbClient } from '../utils/dbHelper';

type MyFixtures = {
  db: Client;
};

export const test = base.extend<MyFixtures>({
  db: async ({}, use) => {
    const client = await createDbClient(); // Connect before test
    await use(client);                     // Run the test
    await client.end();                    // Disconnect after test
  },
});

export { expect } from '@playwright/test';