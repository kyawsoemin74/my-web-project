require('dotenv').config();
const express = require('express');

const exmjs = express();
const mongoose = require('mongoose');

// ချိတ်ဆက်မှု ရှိ၊ မရှိ သိရအောင် console.log ထည့်ပါ
mongoose.connect(`mongodb://127.0.0.1:27017/${process.env.DB_NAME}`)
    .then(() => console.log("Connected to MongoDB:", process.env.DB_NAME))
    .catch(err => console.error("Could not connect to MongoDB:", err));


exmjs.use(express.json());

const userRoutePost = require('./routes/post');
const userRoute = require('./routes/user');


exmjs.use("/user",userRoute);
exmjs.use("/post",userRoutePost);


exmjs.get('/users',(req,res,next)=>{
    res.json({msg: "Comming with Get method"});
})

exmjs.use((err,req,res,next)=>{
    err.status = err.sattus || 200;
    res.status(err.status).json({
        cons:false,
        msg:err.message
    })
});




exmjs.listen(process.env.PORT,()=>{

 console.log(`Server is running at port ${process.env.PORT}`)});
