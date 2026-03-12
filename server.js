const express = require("express")
const axios = require("axios")

const app = express()

app.use(express.json())
app.use(express.static("public"))

app.get("/",(req,res)=>{
res.sendFile(__dirname + "/public/login.html")
})

let token = ""

app.post("/login", async (req,res)=>{
    try{

        const response = await axios.post("https://api.mail.tm/token",{
            address:req.body.email,
            password:req.body.password
        })

        token = response.data.token

        res.json({success:true})

    }catch(e){
        res.json({error:"login failed"})
    }
})

app.get("/emails", async (req,res)=>{
    try{

        const response = await axios.get("https://api.mail.tm/messages",{
            headers:{
                Authorization:`Bearer ${token}`
            }
        })

        res.json(response.data)

    }catch(e){
        res.json({error:"cannot load mail"})
    }
})

const PORT = process.env.PORT || 3000

app.listen(PORT,()=>{
console.log("server running")
})
