//core module
const path=require('path');
//external module
const express=require("express");
const hostRouter=express.Router();

// local module

const rootDir=require('../utils/pathUtil');

hostRouter.get("/add-home",(req,res,next)=>{
  
  res.render('addHome',{pageTitle:"Add Home"});
    
  })

  const registeredHouse=[];

  hostRouter.post("/add-home",(req,res,next)=>{
    console.log('home registered successfull for :' ,req.body,req.body.houseName);
    
    registeredHouse.push({houseName:req.body.houseName});
    res.render('homeAdded',{pageTitle:"registered"});
  
  })


exports.hostRouter=hostRouter;
exports.registeredHouse=registeredHouse;