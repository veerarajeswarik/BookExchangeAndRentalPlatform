import jwt from 'jsonwebtoken';
export default function auth(req,res,next){try{const token=(req.headers.authorization||'').replace(/^Bearer\s+/i,'');if(!token) return res.status(401).json({message:'Please sign in.'});req.user=jwt.verify(token,process.env.JWT_SECRET);next();}catch{return res.status(401).json({message:'Your session has expired. Please sign in again.'});}}
