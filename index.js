
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import authRoutes from './frontEnd/auth.js';
import authorsRoutes from './routes/authors.js';
import booksRoutes from './routes/books.js';
import dvdsRoutes from './routes/dvds.js';
import cdsRoutes from './routes/cds.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/authors', authorsRoutes);
app.use('/books', booksRoutes);
app.use('/dvds', dvdsRoutes);
app.use('/cds', cdsRoutes);

app.get('/', (req, res) => res.json({ ok: true, msg: 'API Supabase funcionando' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server rodando na porta ${PORT}`));
