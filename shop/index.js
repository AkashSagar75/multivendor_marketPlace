require('dotenv').config();

const express = require('express');
const apiproduct = require('./src/Routing/products')
const userapi = require('./src/Routing/user')
 const sellerApi = require('./src/Routing/seller')
const cors = require('cors');
const bodyParser = require('body-parser');


const app = express();

app.use(bodyParser.json());
app.use(express.json());

app.use(cors({origin: 'http://localhost:3000'}));

const port = 8085;

app.use('/productapi', apiproduct); 
app.use('/user', userapi)
 app.use('/seller', sellerApi)

app.listen(port, (err)=>{
     if(err)
     {
        console.log(`Server not started  at http://localhost:${port}`);
     }
     else{
        console.log(`Server started at http://localhost:${port}`);
     }
})

