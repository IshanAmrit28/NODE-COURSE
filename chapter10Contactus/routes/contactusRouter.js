//core module
const path=require('path');

//external module
const express=require("express");
const contactusRouter=express.Router();
const rootDir=require('../utils/pathUtil');

contactusRouter.get("/contact-us",(req,res,next)=>{
  
  res.sendFile(path.join(rootDir,'views','contactUs.html'))

})

contactusRouter.post("/contact-us",(req,res,next)=>{
   console.log(req.body);
    res.sendFile(path.join(rootDir,'views','contactresponse.html'))

})


module.exports=contactusRouter;