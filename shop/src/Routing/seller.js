const express = require('express');
  
const router = express.Router()
  const sellerdata = require('../Controller/Seller')
  const {verifyToken} = require('../Middleware/authuser')

 router.get('/getseller/:user_id', verifyToken, sellerdata.getseller)
 router.get('/getProfile/:user_id', verifyToken, sellerdata.getProfile)
  
  module.exports = router
