//URL Encoded Express

 const express = require('express');

 const path = require('path');
 
 const app1 = express();

 app1.use(express.urlencoded({extended:true}));

 //form load

 app1.get("/",(req , resp)=>{
    resp.sendFile(path.join(__dirname,"views","form.html"))
 });

 app1.post("/form", (req , resp)=>{
    const data = req.body;
    console.log(data);
    resp.json(data)
 });

 app1.listen(8000,()=>{
    console.log("server running on port 8000");
 });