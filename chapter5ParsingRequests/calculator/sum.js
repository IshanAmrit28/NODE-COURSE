const { URLSearchParams } = require("node:url");

const sumReqHandler=(req,res)=>{
  const body=[]
  let result;
  req.on('data',chunk=>body.push(chunk))
  req.on('end',()=>{
    const bodystr=Buffer.concat(body).toString();
    const params=new URLSearchParams(bodystr);
    const bodyObj=Object.fromEntries(params);
     result=Number(bodyObj.first) +Number(bodyObj.second);
    console.log(result);
    
  });
  res.setHeader('Content-Type','text/html');
    res.write(`
      <html>
        <head><title>practice set</title></head>
        <body><h1>your sum is ${result}</h1></body>
        <a href="/">go to home</a>
      </html>
      `);
      return res.end();
}

exports.sumReqHandler=sumReqHandler;