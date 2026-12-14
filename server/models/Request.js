import mongoose from 'mongoose';
const requestSchema = new mongoose.Schema({book_id:{type:mongoose.Schema.Types.ObjectId,ref:'Book',required:true},requester_id:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},owner_id:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},request_type:{type:String,enum:['rental','exchange'],required:true},status:{type:String,enum:['pending','approved','rejected'],default:'pending'},message:{type:String,default:''},rental_days:{type:Number,default:null}},{timestamps:true});
export default mongoose.model('Request',requestSchema);
