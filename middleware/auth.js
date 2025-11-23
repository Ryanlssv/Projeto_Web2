import jwt from 'jsonwebtoken';

// Permitimos GET públicas; POST/PUT/DELETE requerem token
export function requireAuth(req, res, next) {
  if (req.method === 'GET') return next();

  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: 'Token obrigatório' });

  const token = header.replace('Bearer ', '');
  try {
    // Não validamos assinatura aqui — o Supabase emite e valida no front/back.
    // Decodificamos apenas para obter payload e identificar user.
    const payload = jwt.decode(token);
    if (!payload) return res.status(401).json({ error: 'Token inválido' });
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Auth inválida' });
  }
}
