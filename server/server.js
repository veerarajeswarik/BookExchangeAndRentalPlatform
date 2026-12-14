import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import bookRoutes from './routes/books.js';
import requestRoutes from './routes/requests.js';
const app=express();
app.use(cors({origin:process.env.CLIENT_URL?process.env.CLIENT_URL.split(','):true}));
app.use(express.json({limit:'1mb'}));
app.get('/api/health',(req,res)=>res.json({status:'ok',app:'BookLoop API'}));
app.use('/api/auth',authRoutes);app.use('/api/books',bookRoutes);app.use('/api/requests',requestRoutes);
app.use((err,req,res,next)=>{console.error(err);res.status(500).json({message:'Unexpected server error.'});});
const port=process.env.PORT||5000;
if(!process.env.MONGO_URI||!process.env.JWT_SECRET){console.error('Missing MONGO_URI or JWT_SECRET environment variable.');process.exit(1);}
 mongoose.connect(process.env.MONGO_URI).then(()=>app.listen(port,()=>console.log(`BookLoop API running on ${port}`))).catch(e=>{console.error('MongoDB connection failed:',e.message);process.exit(1);});
