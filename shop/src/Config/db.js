const myslq = require('mysql2')


 const db = myslq.createConnection({
host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'shop'
  
 })

 module.exports = db;
 