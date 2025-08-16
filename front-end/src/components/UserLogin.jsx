import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../aaset/CSS/UserLogin.css';

export default function UserLogin() {
  const [Loginstate, setLoginstate] = useState(false); // false => Register form
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const [register_data, setRegisterData] = useState({
    full_name: '',
    email: '',
    phone_no: '',
    password: '',
    confirm_password: '',
    role: 'user'
  });

  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  const handlestate = () => {
    setLoginstate(!Loginstate);
    setMessage('');
  };

  const handleChange = (e, formType = 'register') => {
    const { name, value } = e.target;
    if (formType === 'register') {
      setRegisterData({ ...register_data, [name]: value });
    } else {
      setLoginData({ ...loginData, [name]: value });
    }
  };

  // Register user
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const response = await axios.post('http://localhost:8085/user/UserRegistration', register_data);
      setMessage(response.data.message || 'Registration successful');
      setRegisterData({
        full_name: '',
        email: '',
        phone_no: '',
        password: '',
        confirm_password: '',
        role: 'user'
      });
      setTimeout(() => {
        setLoginstate(true);
        setMessage('');
      }, 500);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Registration failed');
    }
  };

  // Login user
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const response = await axios.post('http://localhost:8085/user/UserLogin', loginData);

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
         else if(response.data.user.role === 'admin'){
           navigate('/Adminhome')
         }
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="login-container">
      {message && <p style={{ color: 'green', textAlign: 'center' }}>{message}</p>}

      {Loginstate ? (
        <form className="login-form" onSubmit={handleLoginSubmit}>
          <h2>Login</h2>

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={loginData.email}
            onChange={(e) => handleChange(e, 'login')}
            autoComplete="email"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={loginData.password}
            onChange={(e) => handleChange(e, 'login')}
            autoComplete="current-password"
            required
          />

          <button type="submit">Login</button>
           <h1 className="forgot-password-heading" onClick={() => navigate('/ForgotPassword')}>
  Forgot Password
</h1>

          <p>
            Don't have an account?{' '}
            <a onClick={handlestate} style={{ cursor: 'pointer', color: 'blue' }}>
              Register
            </a>
          </p>
        </form>
      ) : (
        <div className="register-container">
          <form className="register-form" onSubmit={handleRegisterSubmit}>
            <h2>Create Account</h2>

            <select name="role" onChange={(e) => handleChange(e)} required>
              <option value="user">User</option>
              <option value="seller">Seller</option>
              <option value="admin">Admin</option>
            </select><br /><br />

            <input
              type="text"
              name="full_name"
              placeholder="Full Name"
              value={register_data.full_name}
              onChange={(e) => handleChange(e)}
              autoComplete="name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={register_data.email}
              onChange={(e) => handleChange(e)}
              autoComplete="email"
              required
            />

            <input
              type="tel"
              name="phone_no"
              placeholder="Phone No"
              value={register_data.phone_no}
              onChange={(e) => handleChange(e)}
              autoComplete="tel"
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={register_data.password}
              onChange={(e) => handleChange(e)}
              autoComplete="new-password"
              required
            />

            <input
              type="password"
              name="confirm_password"
              placeholder="Confirm Password"
              value={register_data.confirm_password}
              onChange={(e) => handleChange(e)}
              autoComplete="new-password"
              required
            />

            <button type="submit">Register</button>
            <p>
              Already registered?{' '}
              <a onClick={handlestate} style={{ cursor: 'pointer', color: 'blue' }}>
                Login
              </a>
            </p>
          </form>
        </div>
      )}
    </div>
  );
}
