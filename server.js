import express from 'express'
import welcomeRoute from './src/routes/welcome.route.js'
import dotenv from 'dotenv'
dotenv.config()
const app = express()

app.get('/',(req,res)=>{
    res.send('Hello World')
})

app.use('/welcome', welcomeRoute)


app.listen(3000,()=>{
    console.log('Server is running on port 3000')
})