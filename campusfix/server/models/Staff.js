import mongoose from 'mongoose';
const staffSchema=new mongoose.Schema({name:{type:String,required:true,trim:true},department:{type:String,required:true},specialization:{type:String,required:true},contact:{type:String,required:true}},{timestamps:{createdAt:true,updatedAt:false}});
export default mongoose.model('Staff',staffSchema);
