const express=require("express");
const path =require('path');

//local module
const userRouter=require("./routes/userRouter");
const {hostRouter} = require("./routes/hostRouter");
const rootDir=require('./utils/pathUtil');

const app=express();

app.set('view engine','ejs');
app.set('views','views');

app.use((req,res,next)=>{
  console.log(req.url,req.method);
  next();
})
app.use(express.static(path.join(rootDir,'public')))

app.use(express.urlencoded());
app.use(userRouter)
app.use("/host",hostRouter);

app.use((req,res,next)=>{
  res.status(404).render('404',{pageTitle:"error"});
})
const PORT=3002;
app.listen(PORT,()=>{
  console.log(`server running on address http://localhost:${PORT}`);

})