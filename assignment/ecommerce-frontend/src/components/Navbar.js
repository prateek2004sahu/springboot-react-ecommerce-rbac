import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="navbar">
            <div>
                <Link to="/dashboard">Home</Link>
                {user && <Link to="/profile">Profile</Link>}
            </div>
            <div>
                {user ? (
                    <span style={{ color: 'white', marginRight: '10px' }}>
                        Welcome, {user.username}
                    </span>
                ) : (
                    <Link to="/login">Login</Link>
                )}
                {user && <button onClick={handleLogout}>Logout</button>}
            </div>
        </div>
    );
};

export default Navbar;