const express  = require("express")


const app = express()



app.get("/" ,(req,res)=>{

    res.json({
        msg: "welcome !"
    })
})



app.listen(3000, ()=>{
    console.log("server is up at 3000");
})