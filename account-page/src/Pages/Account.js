import React, { useState, useEffect } from 'react';
import { getUser, saveUser } from '../Utils/Storage';

function Account() {
  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);

  const [form, setForm] = useState({ name: "", email: "" });

  useEffect(() => {
    const saved = getUser();
    if (saved) {
      setUser(saved);
      setForm(saved);
    }
  }, []);

  const updateField = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const saveChanges = () => {
    saveUser(form);
    setUser(form);
    setEditing(false);
    alert("Account updated!");
  };

  if (!user) return <p>No user data found.</p>;

  return (
    <div className="col-md-6 mx-auto">
      <h3>My Account</h3>

      {!editing ? (
        <>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>

          <button className="btn btn-warning" onClick={() => setEditing(true)}>
            Edit
          </button>
        </>
      ) : (
        <>
          <input 
            className="form-control mt-2"
            name="name"
            value={form.name}
            onChange={updateField}
          />

          <input 
            className="form-control mt-2"
            name="email"
            value={form.email}
            onChange={updateField}
          />

          <button className="btn btn-success mt-3" onClick={saveChanges}>
            Save
          </button>
        </>
      )}
    </div>
  );
}

export default Account;
