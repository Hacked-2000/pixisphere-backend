const { verify } = require('../utils/jwt');
const User = require('../models/User');

async function authMiddleware(req, res, next){
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({ error: 'Missing authorization header' });
  const token = auth.replace('Bearer ','');
  try{
    const decoded = verify(token);
    req.user = await User.findById(decoded.id).select('-password');
    if(!req.user) return res.status(401).json({ error: 'Invalid token user' });
    next();
  }catch(err){
    return res.status(401).json({ error: 'Invalid token' });
  }
}

function roleMiddleware(...allowed){
  return (req, res, next) => {
    if(!req.user) return res.status(401).json({ error: 'Not authenticated' });
    if(!allowed.includes(req.user.role)) return res.status(403).json({ error: 'Forbidden - insufficient role' });
    next();
  };
}

module.exports = { authMiddleware, roleMiddleware };
