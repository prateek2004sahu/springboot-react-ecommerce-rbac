import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [form, setForm] = useState({ username: '', email: '', password: '' });
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isLogin) {
                await login(form.username, form.password);
            } else {
                await axios.post('http://localhost:8080/api/auth/register', form);
                alert("Registered successfully! Please login.");
                setIsLogin(true);
                return;
            }
            navigate('/dashboard');
        } catch (err) {
            alert("Error: " + (err.response?.data || err.message));
        }
    };

    return (
        <div className="login-form">
            <h2>{isLogin ? "Login" : "Register"}</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" placeholder="Username" 
                    value={form.username} 
                    onChange={(e) => setForm({...form, username: e.target.value})} required 
                />
                {!isLogin && (
                    <input 
                        type="email" placeholder="Email" 
                        value={form.email} 
                        onChange={(e) => setForm({...form, email: e.target.value})} required 
                    />
                )}
                <input 
                    type="password" placeholder="Password" 
                    value={form.password} 
                    onChange={(e) => setForm({...form, password: e.target.value})} required 
                />
                <button type="submit" className="btn-primary">
                    {isLogin ? "Login" : "Register"}
                </button>
            </form>
            <p onClick={() => setIsLogin(!isLogin)} style={{cursor: 'pointer', color: 'blue', marginTop: '10px'}}>
                {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
            </p>
            <div className="sso">
                <a href="http://localhost:8080/oauth2/authorization/google">
                    <button type="button" style={{background: '#db4437', color: 'white'}}>Login with Google</button>
                </a>
            </div>
        </div>
    );
};

export default Login;