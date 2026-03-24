import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import jwt_decode from "jwt-decode";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));

    useEffect(() => {
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            try {
                const decoded = jwt_decode(token);
                const roles = decoded.roles || [];
                setUser({ 
                    username: decoded.sub, 
                    roles: roles 
                });
            } catch (e) {
                console.error("Invalid token");
                logout();
            }
        } else {
            delete axios.defaults.headers.common['Authorization'];
        }
    }, [token]);

    const login = async (username, password) => {
        const res = await axios.post('http://localhost:8080/api/auth/login', { username, password });
        const jwt = res.data.token;
        localStorage.setItem('token', jwt);
        setToken(jwt);
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
        setToken(null);
    };

    const isAdmin = () => {
        if (!user || !user.roles) return false;
        return user.roles.some(r => r.authority === 'ROLE_ADMIN');
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout, isAdmin }}>
            {children}
        </AuthContext.Provider>
    );
};