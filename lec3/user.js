const http=require('http');
const fs=require('fs');

const server=http.createServer((req,res)=>{
  if(req.url==='/'){
    res.setHeader('Content-type','text/html');
    res.write('<html>');
    res.write('<head><title>HOME</title></head>');
    res.write('<body><h1>gumo gumo na bazooka</h1><body>');
    res.write('<form action="/submit-details" method="POST">');
    res.write('<input type="text" name="username" placeholder="enter your name"><br>');
    res.write('<label for ="male">Male</label>')
    res.write('<input type="radio" name="gender" value="male" />')
    res.write('<label for ="female">Female</label>')
    res.write('<input type="radio" name="gender" value="female" />')
    res.write('<br><input type="submit" value="Submit">')
    res.write('</form>')
    res.write('</body>')
    res.write('</html>');
    return res.end();
  }else if(req.url.toLocaleLowerCase()=='/submit-details' && req.method=='POST'){
    fs.writeFileSync('user.txt','ishan');
    res.statusCode=302;
    res.setHeader('Location','/');
  }
    res.setHeader('Content-type','text/html');
    res.write('<html>');
    res.write('<head><title>yohohooho</title></head>');
    res.write('<body><h1>one piece is real</h1><body>');
    res.write('</html');
    return res.end();
  }
);

const PORT=3000
server.listen(PORT,()=>{
  console.log(`server running on http://localhost:${PORT}`);
});