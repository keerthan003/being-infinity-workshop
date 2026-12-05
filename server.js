const express=require("express");
const app=express();
const port= process.env.PORT || 4000;
app.use(express.static("frontend"));
console.log("In the server");


app.listen(port, function(){
    console.log("Server is running on port: http://localhost:" + port);
});