import { jwtDecode } from 'jwt-decode';

export const getCurrentUser = () => {
  const token = sessionStorage.getItem('token');
  const user_id = sessionStorage.getItem('user_id');
  const full_name = sessionStorage.getItem('full_name');
  const email = sessionStorage.getItem('email');

  if (token && user_id) {
    return {
      token,
      user_id: parseInt(user_id),
      full_name,
      email
    };
  }

  return null;
};
