const {sumReqHandler}=require('./sum')
const reqhandler=(req,res)=>{
  console.log(req.url,req.method);
  if(req.url==='/'){
    res.setHeader('Content-Type','text/html');
    res.write(`
      <html>
        <head><title>practice set</title></head>
        <body><h1>welcome to calculator</h1></body>
        <a href="/calculator">go to calci</a>

      </html>
      `);
      return res.end();
  }else if(req.url.toLowerCase()==='/calculator'){
    res.setHeader('Content-Type','text/html');
    res.write(`
      <html>
        <head><title>practice set</title></head>
        <body><h1>here is calculator</h1></body>
        <form action="/calculate-result" method="POST">
        <input type="text" placeholder="first number" name="first"/>
        <input type="text" placeholder="second number" name="second"/>
        <input type="submit" value="sum"/>
        </form>

      </html>
      `);
      return res.end();
  }else if(req.url.toLowerCase()==='/calculate-result' && req.method==='POST'){
      return sumReqHandler(req,res);
      
  }
    res.setHeader('Content-Type','text/html');
    res.write(`
      <html>
        <head><title>practice set</title></head>
        <body><h1>404 page doesnot exixts</h1></body>
        <a href="/">go to home</a>

      </html>
      `);
      return res.end();
  
  
}

exports.reqhandler=reqhandler;