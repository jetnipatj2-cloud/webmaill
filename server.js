const express = require("express")
const axios = require("axios")

const app = express()

app.use(express.static("public"))

app.get("/emails", async (req,res)=>{

try{

let response = await axios.get("https://api.mail.tm/messages")

res.json(response.data)

}catch(e){

res.json({error:"cannot load mail"})

}

})

app.listen(3000,()=>{
console.log("Server running on http://localhost:3000")
})