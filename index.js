const express = require('express');
require('dotenv').config();
const app= express();

const port = process.env.PORT;

app.get('/fb',(req, res)=>{
        res.send('Hello Bikash. Lets do it')
})

app.get('/login', (req, res)=>{
    res.send('<h1>Login at bikash sharma </h1>')
})


app.get('/user',(req, res)=>{
  const users =[ {
    name :"Bikash", age:26
  },
  {name:"Akash",age:24}
]

  res.send(users);
})


app.listen(port,()=>{
    console.log(`app is running on port ${port}`)
})