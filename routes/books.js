import express from 'express';
import { supabase } from '../config/supabase.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// GET all + join author
router.get('/', async (req, res) => {
  const { data, error } = await supabase.from('books').select('*, authors(*)');
  if (error) return res.status(400).json(error);
  res.json(data);
});

router.post('/', requireAuth, async (req, res) => {
  const { data, error } = await supabase.from('books').insert(req.body).select();
  if (error) return res.status(400).json(error);
  res.status(201).json(data);
});

router.get('/:id', async (req, res) => {
  const { data, error } = await supabase.from('books').select('*, authors(*)').eq('id', req.params.id).single();
  if (error) return res.status(404).json(error);
  res.json(data);
});

router.put('/:id', requireAuth, async (req, res) => {
  const { data, error } = await supabase.from('books').update(req.body).eq('id', req.params.id).select();
  if (error) return res.status(400).json(error);
  res.json(data);
});

router.delete('/:id', requireAuth, async (req, res) => {
  const { data, error } = await supabase.from('books').delete().eq('id', req.params.id);
  if (error) return res.status(400).json(error);
  res.json(data);
});

export default router;