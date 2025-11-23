import express from 'express';
import { supabase } from '../config/supabase.js';

const router = express.Router();

// Retorna URL para iniciar login Google (frontend pode redirecionar)
router.get('/google', async (req, res) => {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${process.env.FRONTEND_URL || 'http://127.0.0.1:5500/frontEnd/callback.html'}`
    }
  });

  if (error) return res.status(400).json({ error });
  res.json({ url: data.url });
});

// Callback (opcional) - normalmente o front pega o token via redirect do Supabase
router.get('/google/callback', (req, res) => {
  res.send('Callback Google - verifique o front-end para pegar o token do Supabase.');
});

export default router;



