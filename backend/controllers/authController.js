const { supabase } = require('../services/supabaseService');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
  const { nik, password } = req.body;
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('nik', nik)
    .eq('password', password)
    .single();

  if (error || !data) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: data.id, role: data.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
  res.json({ token, user: { id: data.id, role: data.role, name: data.name } });
};