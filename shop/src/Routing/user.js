const express = require('express');

const router = express.Router();

const Registration = require('../Controller/user');

router.post('/UserRegistration', Registration.UserRegistration);

router.post('/UserLogin', Registration.UserLogin);
router.post('/UserLogout', Registration.UserLogout)
 router.post('/SentOtp',Registration.SentOtp)
  router.post('/VerifyOtp', Registration.VerifyOtp)
   router.post('/resetPassword', Registration.resetPassword)
   
module.exports = router;