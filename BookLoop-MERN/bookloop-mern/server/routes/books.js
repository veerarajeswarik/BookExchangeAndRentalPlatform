import {Router} from 'express';
import Book from '../models/Book.js';
import auth from '../middleware/auth.js';
const router=Router();
router.get('/',async(req,res)=>{try{const books=await Book.find({availability:'available'}).populate('owner_id','name').sort({createdAt:-1});res.json(books.map(b=>({...b.toObject(),id:b._id.toString(),owner_id:b.owner_id?._id.toString(),owner_name:b.owner_id?.name||'BookLoop member'})));}catch{res.status(500).json({message:'Could not load books.'});}});
router.post('/',auth,async(req,res)=>{try{const b=await Book.create({...req.body,owner_id:req.user.id});res.status(201).json(b);}catch(e){res.status(400).json({message:e.message||'Could not create listing.'});}});
router.put('/:id',auth,async(req,res)=>{try{const b=await Book.findOneAndUpdate({_id:req.params.id,owner_id:req.user.id},req.body,{new:true,runValidators:true});if(!b)return res.status(404).json({message:'Listing not found.'});res.json(b);}catch{res.status(400).json({message:'Could not update listing.'});}});
router.delete('/:id',auth,async(req,res)=>{const b=await Book.findOneAndDelete({_id:req.params.id,owner_id:req.user.id});if(!b)return res.status(404).json({message:'Listing not found.'});await (await import('../models/Request.js')).default.deleteMany({book_id:b._id});res.json({message:'Listing deleted.'});});
export default router;
