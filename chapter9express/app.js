const express=require('express');
const userRequestHandler=require('./user');
const app=express();
app.use("/",(req,res,next)=>{
  console.log("came in first middleware",req.url,req.method)
  next();
});

app.use("/submit-details",(req,res,next)=>{
  console.log("came in second middleware",req.url,req.method)
})



const PORT=3002;

app.listen(PORT,()=>{
  console.log(`server running on http://localhost:${PORT}`);
})