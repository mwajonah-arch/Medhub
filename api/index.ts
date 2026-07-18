import express, { Express } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { neon } from '@neondatabase/serverless';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Neon Database setup
const sql = neon(process.env.DATABASE_URL!);

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'MedHub API is running!' });
});

// Example DB route
app.get('/api/products', async (req, res) => {
  try {
    const result = await sql`SELECT * FROM products LIMIT 10`;
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Database error' });
  }
});

// Start server (only when running locally, not on Vercel)
if (process.env.NODE_ENV !== 'production') {
  app.listen(port, () => {
    console.log(`⚡️ Server is running at http://localhost:${port}`);
  });
}

export default app;
