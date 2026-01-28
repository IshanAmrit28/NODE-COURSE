//core module
const path=require('path');
//external module
const express=require("express");
const userRouter=express.Router();

// local module

const rootDir=require('../utils/pathUtil');
const { registeredHouse } = require('./hostRouter');

userRouter.get("/",(req,res,next)=>{
  console.log(registeredHouse);
  // res.sendFile(path.join(rootDir,'views','home.html'))
  res.render('home',{registeredHouse,pageTitle:"AirBNB Home"});
})

module.exports=userRouter;