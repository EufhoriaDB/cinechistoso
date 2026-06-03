const http=require("http");

http.createServer(

(req,res)=>{

res.writeHead(

200,

{

"Content-Type":"text/plain"

}

);

res.end(

"Servidor activo"

);

}

)

.listen(

3000,

()=>{

console.log(

"Puerto 3000"

);

}

);