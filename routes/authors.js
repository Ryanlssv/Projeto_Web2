import express from 'express';
import { supabase } from '../config/supabase.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();
router.use(requireAuth);

router.get('/', async (req, res) => {
  const { data, error } = await supabase.from('authors').select('*');
  if (error) return res.status(400).json(error);
  res.json(data);
});

router.post('/', async (req, res) => {
  const { data, error } = await supabase.from('authors').insert(req.body).select();
  if (error) return res.status(400).json(error);
  res.status(201).json(data);
});


router.get('/:id', async (req, res) => {
  const { data, error } = await supabase.from('authors').select('*').eq('id_authors', req.params.id).single();
  if (error) return res.status(404).json(error);
  res.json(data);
});


router.put('/:id', async (req, res) => {
  const { data, error } = await supabase.from('authors').update(req.body).eq('id_authors', req.params.id).select();
  if (error) return res.status(400).json(error);
  res.json(data);
});


router.delete('/:id', async (req, res) => {
  const { data, error } = await supabase.from('authors').delete().eq('id_authors', req.params.id);
  if (error) return res.status(400).json(error);
  res.json(data);
});

export default router;
