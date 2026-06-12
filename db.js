const mongoose = require('mongoose');

const connectDB = ()=>{
    mongoose.connect("mongodb://localhost:27017/NME")
    .then((result) => {
        console.log("connected!!!");
    }).catch((err) => {
        console.log(err);
        
    });
}
connectDB();

module.exports = {connectDB}