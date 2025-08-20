const express = require("express");
const app = express();

let port =8080;


app.get("/",(req,res)=>{
    res.send("hello world")
});

app.get("/register",(req,res)=>{
res.send("this is a register page")
})

app.get("/global",(req,res)=>{
res.send("this is global page");
});

app.listen(port,()=>{
    console.log("lisitning to the port 8080")
});

