import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveUser } from '../Utils/Storage';

function Register() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const updateField = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const handleRegister = () => {
    // basic validation
    if (!form.name || !form.email || !form.password) {
      alert("Please fill all fields.");
      return;
    }

    // save new user
    saveUser(form);
    alert("Account created successfully!");
    nav("/");
  };

  return (
    <div className="col-md-6 mx-auto">
      <h3>Register</h3>

      <input 
        className="form-control mt-2"
        name="name" 
        placeholder="Enter name"
        onChange={updateField}
      />

      <input 
        className="form-control mt-2"
        name="email" 
        placeholder="Enter email"
        onChange={updateField}
      />

      <input 
        className="form-control mt-2"
        name="password" 
        placeholder="Enter password"
        type="password"
        onChange={updateField}
      />

      <button className="btn btn-primary mt-3" onClick={handleRegister}>
        Register
      </button>
    </div>
  );
}

export default Register;
