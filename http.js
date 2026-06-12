 const http = require('http');

 const server = http.createServer((req,resp)=>{
    switch (req.url) {

        case "/":
            resp.end("Home....");
            break;

        case "/about":
            resp.end("About....");
            break;

             case "/about":
            resp.end("Contact....");
            break;

        default:
            resp.end("Errro...");
            break;
    }

});

server.listen(4000,()=>{
    console.log("server is running on 4000");
})