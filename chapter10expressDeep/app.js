const express=require('express');
const bodyParser=require('body-parser');
const app=express();


app.use((req,res,next)=>{
  console.log("first dummy middleware");
  next();
})

app.use((req,res,next)=>{
  console.log("second dummy middleware");
  next();
})

// app.use((req,res,next)=>{
//   console.log("third dummy middleware");
//   res.send("<h1>hello</h1>");
// })


app.get("/",(req,res,next)=>{
  console.log("handling / for GET ",req.url,req.method);
  res.send(`<h1>hello</h1>`);
  
})

app.get("/contact-us",(req,res,next)=>{
  console.log("handling / for GET ",req.url,req.method);
  res.send(`
    <h1>contact us</h1>
    <form action="/contact-us" method="POST">
    <input type="text" name="name" placeholder="name" />
    <input type="text" name="email" placeholder="email" />
    <input type="Submit"/>
    </form>
    `);
    
  })

    app.post("/contact-us",(req,res,next)=>{
    console.log("first handling",req.url,req.method,req.body);
    
    next();

})

  app.use(bodyParser.urlencoded());

  app.post("/contact-us",(req,res,next)=>{
    console.log("handling contact us for POST ",req.url,req.method,req.body);
    res.send(`<h1>we will contact you shortly</h1>`);

})

  
  const PORT=3000;
  app.listen(PORT,()=>{
    console.log(`server running on http://localhost:${PORT}`);
  })