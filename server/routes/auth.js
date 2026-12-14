import {Router} from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
const router=Router();
const makeToken=user=>jwt.sign({id:user._id.toString(),name:user.name,email:user.email},process.env.JWT_SECRET,{expiresIn:'7d'});
router.post('/register',async(req,res)=>{try{const{name,email,password}=req.body;if(!name||!email||!password||password.length<6)return res.status(400).json({message:'Enter your name, valid email and a password of at least 6 characters.'});if(await User.findOne({email:email.toLowerCase()}))return res.status(409).json({message:'An account with this email already exists.'});const user=await User.create({name,email:email.toLowerCase(),password:await bcrypt.hash(password,12)});res.status(201).json({token:makeToken(user),user:{id:user._id,name:user.name,email:user.email}});}catch(e){res.status(500).json({message:'Could not create account.'});}});
router.post('/login',async(req,res)=>{try{const user=await User.findOne({email:(req.body.email||'').toLowerCase()}).select('+password');if(!user||!await bcrypt.compare(req.body.password||'',user.password))return res.status(401).json({message:'Incorrect email or password.'});res.json({token:makeToken(user),user:{id:user._id,name:user.name,email:user.email}});}catch{res.status(500).json({message:'Could not sign in.'});}});
export default router;
