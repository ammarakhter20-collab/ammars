import React, { useEffect } from 'react'
import login from './pages/StdLogin'
import { useNavigate } from 'react-router-dom';
const Logout = () => {
const navigate = useNavigate();

    useEffect (() => {
      //  localStorage.removeItem('key');
      //  localStorage.removeItem('user');
      localStorage.clear();
       navigate('/login');

    })
  return (
    <div></div>
  )
}

export default Logout
