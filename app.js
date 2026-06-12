const mogoose = require('mongoose');
const express = require('express');
const { connectDB } = require('./db');
const { default: mongoose } = require('mongoose');
const app = express();
app.use(express.json());
connectDB();

//Schema & MOdel

const studentschema = new mogoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
    },
    course:{
        type:String,
        enum:["IT","SALES","AUDIT","TELE"],
        required:true,
    },
    age:{
        type:Number,
        required:true,
    },
}, { timestamps:true
});

//Model

const studentModel = mongoose.model("student",studentschema);

//Insert

app.post("/add", async(req , resp)=>{
    try {
        const data = req.body
        const result = await studentModel.insertMany(data);
        resp.json(result);
    } catch (error) {
        console.log(error);
    }
});

//update

app.patch("/update/:id", async(req , resp)=>{
    try {
        const result = await studentModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );
        resp.json(result);
    } catch (error) {
        console.log(error);
    }
});

//Show

app.get("/show", async(req , resp)=>{
    try {
        const result = await studentModel.find()
        resp.json(result);
    } catch (error) {
        console.log(error);
    }
});

//Delete

app.delete("/delete/:id", async(req , resp)=>{
    try {
        const result = await studentModel.findByIdAndDelete(
            req.params.id
        );
        resp.json(result);
    } catch (error) {
        console.log(error);
    }
});


app.listen(1000,()=>{
    console.log("server is running on port 1000");
});