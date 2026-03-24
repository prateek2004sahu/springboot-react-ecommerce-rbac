import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
    const [products, setProducts] = useState([]);
    const { isAdmin } = useContext(AuthContext);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            const res = await axios.get('http://localhost:8080/api/products');
            setProducts(res.data);
        } catch (err) {
            console.error("Error loading products");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure?")) return;
        try {
            await axios.delete(`http://localhost:8080/api/products/${id}`);
            setProducts(products.filter(p => p.id !== id));
        } catch (err) {
            alert("Error deleting product: " + err.response?.statusText);
        }
    };

    return (
        <div>
            <h2>Product Dashboard</h2>
            {products.map(p => (
                <div key={p.id} className="product-card">
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>
                    <strong>${p.price}</strong>
                    
                    {isAdmin() && (
                        <div className="admin-actions">
                            <button className="btn-primary">Edit</button>
                            <button className="btn-danger" onClick={() => handleDelete(p.id)}>Delete</button>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default Dashboard;