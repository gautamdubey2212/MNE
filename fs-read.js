  const fs = require('fs');

  let data = "Hello Everyone my name is Gautam Dubey";

  fs.writeFile("./text.txt",data,(err)=>{
    if (err) {
        console.log(err);
    }else{
        console.log("File Created!!!");
    }
  })