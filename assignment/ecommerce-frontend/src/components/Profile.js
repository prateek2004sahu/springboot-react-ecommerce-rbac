import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
    const { user } = useContext(AuthContext);

    if (!user) return <div>Please login</div>;

    return (
        <div style={{ maxWidth: '500px', margin: '20px auto' }}>
            <h2>User Profile</h2>
            <div className="product-card">
                <p><strong>Username:</strong> {user.username}</p>
                <p><strong>Role:</strong> {user.roles[0]?.authority}</p>
                
                <h3>Change Password</h3>
                <form>
                    <input type="password" placeholder="New Password" /><br/><br/>
                    <button type="submit" className="btn-primary">Update Password</button>
                </form>
            </div>
        </div>
    );
};

export default Profile;