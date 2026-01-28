const http=require('http');


const server=http.createServer((req,res)=>{
  if(req.url==='/'){
    res.setHeader('Content-type','text/html');
    res.write('<html>');
    res.write('<head><title>HOME</title></head>');
    res.write('<body><h1>gumo gumo na bazooka</h1><body>');
    res.write('</html');
    return res.end();
  }else if(req.url==='/products'){
    res.setHeader('Content-type','text/html');
    res.write('<html>');
    res.write('<head><title>product</title></head>');
    res.write('<body><h1>pirate king</h1><body>');
    res.write('</html');
    return res.end();
  }else{
    res.setHeader('Content-type','text/html');
    res.write('<html>');
    res.write('<head><title>yohohooho</title></head>');
    res.write('<body><h1>one piece is real</h1><body>');
    res.write('</html');
    return res.end();
  }
  
});

const PORT=3000
server.listen(PORT,()=>{
  console.log(`server running on http://localhost:${PORT}`);
});