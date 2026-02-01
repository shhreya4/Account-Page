import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
     return (
        <nav className="navbar navbar-dark bg-dark px-3">
           <Link className="navbar-brand" to="/">MyAccountPage</Link>
           <div>
            <Link className="btn btn-outline-light btn-sm mx-1" to="/">Login</Link>
            <Link className="btn btn-outline-light btn-sm mx-1" to="/register">Register</Link>
           </div>
        </nav>
     );
}

export default Navbar;