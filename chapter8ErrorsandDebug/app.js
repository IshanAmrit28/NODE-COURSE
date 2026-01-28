const http=require('http');
const testingSyntax=require('./syntax')

const server=http.createServer((req,res)=>{
  console.log(req.url,req.method);
  testingSyntax();
  testingSyntax();
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello! Your GET request worked 🚀");
});

const PORT=3002;

server.listen(PORT,()=>{
  console.log(`server running on http://localhost:${PORT}`);
})