import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUser } from '../Utils/Storage';

function Login() {
  const nav = useNavigate();
  const [login, setLogin] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setLogin({...login, [e.target.name]: e.target.value});
  };

  const handleLogin = () => {
    const savedUser = getUser();

    if (!savedUser) {
      alert("No account found. Please register first.");
      return;
    }

    if (login.email === savedUser.email && login.password === savedUser.password) {
      alert("Login successful!");
      nav("/account");
    } else {
      alert("Incorrect email or password.");
    }
  };

 
   return (
  <div className="d-flex justify-content-center">
    <div className="main-box">
      <h3 className="page-title">Login</h3>

      <input 
        className="form-control mt-2"
        name="email" 
        placeholder="Enter email"
        onChange={handleChange}
      />

      <input 
        className="form-control mt-2"
        name="password" 
        placeholder="Enter password"
        type="password"
        onChange={handleChange}
      />

      <button className="btn btn-success w-100 mt-3" onClick={handleLogin}>
        Login
      </button>
    </div>
  </div>
);

}

export default Login;
