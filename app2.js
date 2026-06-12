const app2 = require('express');
const app2  = express();

app2.get("/", (req , resp)=>{
    resp.end("Helloooo!!!")
});

app2.post("/add", (req, resp)=>{
    const data = req.body;
    console.log(data);
    resp.json(data);
});

app2.listen(7000, ()=>{
    console.log("server is running on port 7000");
    
});