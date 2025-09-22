const express = require('express')
const app = express();

const PORT = process.env.PORT  || 3000

app.use('/',(req,res)=>{
    res.send('my k8s project is run successfully')
})
app.listen(PORT , ()=>{
    console.log(`server listning ${PORT}`)
})