const express=require('express');
const app=express();
const Groq = require('groq-sdk');
require('dotenv').config();
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const port=3000;

app.use(express.json());
app.use(express.static('public'));

app.post('/api/about',async (req,res)=>{
const userMessage=req.body.message;
    console.log(userMessage);   
const response = await groq.chat.completions.create({
    messages: [
        { role: "system", content: "You are a portfolio assistant for John Doe..." },
        { role: "user", content: userMessage }
    ],
    model: "llama-3.1-8b-instant"
});
 console.log(response.choices[0].message.content);
    res.json({ message: response.choices[0].message.content });
});
    app.listen(port,()=>{
});