const fs=require('fs');
const userRequestHandler=(req,res)=>{
  if(req.url==='/'){
    res.setHeader('Content-type','text/html');
    res.write('<html>');
    res.write('<head><title>HOME</title></head>');
    res.write('<body><h1>gumo gumo na bazooka</h1></body>');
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
    const body=[]
    req.on('data',chunk =>{
      console.log(chunk); // reading chunk
      body.push(chunk);
    })

    req.on('end',()=>{
      const fullBody=Buffer.concat(body).toString();
      console.log(fullBody);
      const params=new URLSearchParams(fullBody);
      // const bodyObject={};
      // for(const [key,val] of params.entries()){
      //     bodyObject[key]=val;
      // }
      const bodyObject=Object.fromEntries(params);
      fs.writeFileSync('user.txt',JSON.stringify(bodyObject));
      console.log(bodyObject);
    })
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

module.exports=userRequestHandler  

