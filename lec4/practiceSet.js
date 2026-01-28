const http=require('http');

const server=http.createServer((req,res)=>{
  console.log(req.url,req.method);
  if(req.url==='/home'){
    res.write('<h1>Home</h1>');
    res.write('<h1>Home</h1>');
    return res.end();
  }
  else if(req.url==='/women'){
    res.write('<h1>Women</h1>');
    
    return res.end();
  }
  else if(req.url==='/men'){
    res.write('<h1>Men</h1>');
    
    return res.end();
  }
  else if(req.url==='/kids'){
    res.write('<h1>Kids</h1>');
    
    return res.end();
  }
  else if(req.url==='/cart'){
    res.write('<h1>Cart</h1>');
    
    return res.end();
  }
  res.write(`
    <!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Myntra</title>
  </head>
  <body>
    <head>
      <nav>
        <ul>
          <li><a href="/home">Home</a></li>
          <li><a href="/men">Men</a></li>
          <li><a href="/women">women</a></li>
          <li><a href="/kids">kids</a></li>
          <li><a href="/cart">cart</a></li>
        </ul>
      </nav>
    </head>
  </body>
</html>
    `)
  res.end();
});

const PORT=3000
server.listen(PORT,()=>{
  console.log(`server running on http://localhost:${PORT}`);
});