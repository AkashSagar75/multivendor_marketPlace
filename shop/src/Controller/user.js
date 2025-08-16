require('dotenv').config();
const db = require('../Config/db.js');
const jwt = require("jsonwebtoken");
const bcrypt = require('bcryptjs');
 const {sendLoginMail, resetPasswordmail} = require('../Mailservices/Auth.js')
const storageOtp = {}
const nodemailer = require('nodemailer');
const SECRET_KEY = process.env.SECRET_KEY;

exports.UserRegistration = async (req, res) => {
  const { full_name, email, phone_no, password, confirm_password, role } = req.body;

  if (!full_name || !email || !phone_no || !password || !role || !confirm_password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  if (password.length < 8) {
    return res.status(400).json({ message: 'Password must be at least 8 characters' });
  }

  if (password !== confirm_password) {
    return res.status(400).json({ message: 'Passwords do not match' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const sql = 'INSERT INTO users (full_name, email, phone_no, password, role) VALUES (?, ?, ?, ?, ?)';

  db.query(sql, [full_name, email, phone_no, hashedPassword, role], (err, result) => {
    if (err) {
      return res.status(500).json({ message: `Internal error: ${err.message}` });
    } else {
      
      return res.status(200).json({ message: 'User registered successfully' });
    }
  });
};

exports.UserLogin = async (req, res) => {
  const { email, password } = req.body ;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const sql = 'SELECT * FROM users WHERE email = ?';

  db.query(sql, [email], async (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error', error: err });

    if (!results || results.length === 0) {
      return res.status(401).json({ message: 'User not found' });
    }

    const user = results[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.user_id, email: user.email }, SECRET_KEY, { expiresIn: '1h' });
        await sendLoginMail(user);
    return res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user.user_id,
        full_name: user.full_name,
        email: user.email,
        role: user.role
      }
    });
  });
};

exports.UserLogout = async (req, res) => {
  return res.status(200).json({ message: 'Logout successful. Please clear sessionStorage on frontend.' });
};

exports.SentOtp = async (req, res) => {

  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ message: "Please enter the E-mail id" })


  }
  const sql = 'SELECT * FROM users WHERE email =?';

  db.query(sql, [email], (err, result) => {

    if (result.length === 0) {
      return res.status(404).json({ message: 'Email not registered' });
    }
    const createOtp = Math.floor(100000 + Math.random() * 900000);
    console.log("create Otp", createOtp)

    storageOtp[email] = createOtp;
    console.log("storageOTP", storageOtp)


    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      }
    })
    const mailoption = {
      from: 'noreply@gmail.com',
      to: email,
      subject: 'Your OTP Code',
      text: `Dear User,

        We received a request to reset your password. Please use the following OTP (One-Time Password) to proceed:

        OTP: ${createOtp}

        Note: This OTP is valid for 10 minutes and can be used only once. Please do not share it with anyone for security reasons.

        If you did not initiate this request, please ignore this email.

        Regards,  
        Sagar Shop Team`
    }
     transporter.sendMail(mailoption, (err, info)=>{
       if(err)
       {
        return res.status(500).json({ message: 'Email send failed', error: err})
       }
       else{
         return  res.status(200).json({ message: 'OTP sent successfully' });
       }
     })
  })



}

exports.VerifyOtp = async (req,res)=>{
   
    const {email, otp} = req.body;

    if(!email || !otp)
    {
       return res.status(400).json({message: 'Email and OTP required'})
    }
  const storagedotp = storageOtp[email]

  if(!storagedotp || storagedotp !== parseInt(otp))

    return res.status(400).json({ message: 'Invalid OTP' });
    
    
    delete storageOtp[email]
    res.status(200).json({ message: 'OTP Verified Successfully'})
  
}


  exports.resetPassword = async (req, res) => {
  const { email, password } = req.body;

  try {
    const hashed = await bcrypt.hash(password, 8);
    const updateSql = `UPDATE users SET password = ? WHERE email = ?`;

    db.query(updateSql, [hashed, email], (err, result) => {
      if (err) {
        console.error("DB Error:", err);
        return res.status(500).json({ message: "Failed to update password" });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "User not found" });
      }

      const fetchSql = `SELECT * FROM users WHERE email = ?`;
      db.query(fetchSql, [email], (err, userResult) => {
        if (err) {
          return res.status(500).json({ message: "Error fetching user after password reset" });
        }

        const user = userResult[0];
        const token = jwt.sign({ id: user.user_id, email: user.email }, SECRET_KEY, { expiresIn: '1h' });
        resetPasswordmail(user);

        return res.status(200).json({
          message: "Password updated successfully",
          token,
          user: {
            id: user.user_id,
            full_name: user.full_name,
            email: user.email,
            role: user.role
          }
        });
      });
    });
  } catch (error) {
    console.error("Hashing Error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
