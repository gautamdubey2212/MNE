const express = require('express');
const app = express();

let path = ("/views");

app.get("/", (req , resp)=>{
    resp.sendFile(path.join(__dirname,"views","Home.html"));
});

app.get("/about", (req , resp)=>{
    resp.sendFile(path.join(__dirname,"views","About.html"));
});

app.get("/contact", (req , resp)=>{
    resp.sendFile(path.join(__dirname,"views","Contact.html"));
});

app.use((req , resp, next)=>{
    resp.sendFile(path.join(__dirname,"views","Error.html"));
});

app.listen(4000, ()=>{
    console.log("server is running on port 4000");
});