const express=require('express');
const path=require('path');
const rootDir=require('./utils/pathUtil')
const homeRouter = require('./routes/homeRouter');
const contactusRouter = require('./routes/contactusRouter');
const app=express();

app.use(express.urlencoded());
app.use(homeRouter)
app.use(contactusRouter)

app.use((req,res,next)=>{
  res.status(404).sendFile(path.join(rootDir,'views','404.html'));
})

const PORT=3000;
app.listen(PORT,()=>{
  console.log(`server running on http://localhost:${PORT}`);
})