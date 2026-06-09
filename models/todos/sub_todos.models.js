import mongoose from "mongoose"
const subTodo=new mongoose.Schema({
  
},{timestamps:true})

const SubTodo=new mongoose.model("SubTodo",subTodo)