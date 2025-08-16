 import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../aaset/CSS/ForgotPassword.css';
import { ResetPassword, VerifyOtp, sentOtp } from '../API/ApiServices';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [resData, setResData] = useState('');
  const [showOTP, setShowOTP] = useState(false);
  const [message, setMessage] = useState('');
   const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [step, setStep] = useState(1);

  const navigate = useNavigate();

  const handleSendOtp = async (e) => {
    e.preventDefault();
    try {
      const response = await sentOtp(email);
      setResData(response);
      
      setShowOTP(true);
      setStep(2);
    } catch (error) {
      setMessage(error.message || 'Failed to send OTP');
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      const response = await VerifyOtp({ email, otp });

      setMessage(response.message || 'OTP verified successfully!');

       setStep(3);
      
    } catch (error) {
       setMessage(error.message || 'Invalid OTP');
    }
  };
   const handleReset = async (e) => {
  e.preventDefault();
  if (password !== confirmPassword) {
    setMessage("Passwords do not match");
    return;
  }

  try {
    const response = await ResetPassword({ email, password });
     

    setMessage(response.data.message || "Password reset successfully");
   if (response.data.token) {
        sessionStorage.setItem('token', response.data.token);
        sessionStorage.setItem('user_id', response.data.user.id);
        sessionStorage.setItem('full_name', response.data.user.full_name);
        sessionStorage.setItem('email', response.data.user.email);
        sessionStorage.setItem('user', JSON.stringify(response.data.user));

        console.log("User Info Stored:", response.data.user);

        if (response.data.user.role === 'user') {
          navigate('/');
        } else if (response.data.user.role === 'seller') {
          navigate('/SellerDashboard');
        }
      }
  } catch (error) {
    console.error(error);
    setMessage("Something went wrong");
  }
};


  return (
    <>
      
        { step === 1 && (<div className="forgot-container">
          <form className="forgot-form" onSubmit={handleSendOtp}>
            <h2>Forgot Password</h2>
            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Send OTP</button>
            <p onClick={() => navigate('/UserLogin')}>Back</p>
            {message && <p className="message">{message}</p>}
          </form>
        </div>)}
      
        {step=== 2 && (<div className="otp-container">
          <form className="otp-form" onSubmit={handleVerifyOtp}>
            <h2>Verify OTP</h2>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 6-digit OTP"
              required
            />
            <button type="submit">Verify</button>
            {message && <p className="otp-message">{message}</p>}
          </form>
        </div>)}
    


     { step ===3 && (<div className="reset-container">
      <form className="reset-form" onSubmit={handleReset}>
        <h2>Reset Password</h2>

        <input
          type="password"
          placeholder="Enter new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Confirm new password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <button type="submit">Reset Password</button>

        {message && <p>{message}</p>}
      </form>
    </div>)}
  
    </>
  );
};

export default ForgotPassword;
