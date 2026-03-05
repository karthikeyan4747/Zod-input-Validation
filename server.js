const express = require('express')
const {z} = require('zod')
const app = express()

app.use(express.json())

const userScheme = z.object({
    name:z.string().min(2),
    email:z.string().email(),
    age:z.number().min(18)
})

app.get('/',(req,res)=>{
    res.send("alu")
})

app.post('/user',(req,res)=>{
    const result = userScheme.safeParse(req.body)

    if(!result.success){
        return res.status(400).json({errors:result.error.flatten()})
    }

    res.status(201).json({message:"User Created",data:result.data})

})

app.listen(3000,()=>{
    console.log("http://localhost:3000")
})