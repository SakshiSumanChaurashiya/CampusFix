import mongoose from 'mongoose';
const userSchema=new mongoose.Schema({name:{type:String,required:true,trim:true},studentId:{type:String,required:true,unique:true,trim:true},email:{type:String,required:true,unique:true,lowercase:true,trim:true},department:{type:String,required:true},password:{type:String,required:true,select:false},role:{type:String,enum:['student','admin'],default:'student'}},{timestamps:{createdAt:true,updatedAt:false}});
export default mongoose.model('User',userSchema);
