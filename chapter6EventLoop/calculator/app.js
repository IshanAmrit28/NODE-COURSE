const http=require('http');
const {reqhandler}=require('./handler');
const server=http.createServer(reqhandler);

const PORT=3000;
server.listen(PORT, ()=>{
  console.log(`server running on http://localhost:${PORT}`)
})