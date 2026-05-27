import React, { useState, useRef,useEffect } from "react";
import {useNavigate} from "react-router-dom";
import Logo from '../components/Logo';
import "../css/user.css";

// Profile page
function Profile() {
    const [userData, setUserData] = useState(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef(null);
    const navigate = useNavigate();

    // function to handle contact navigation
    const handleContact = () => {
        navigate('/contact');
        setIsMenuOpen(false);
    };
    // function to handle profile navigation
    const handleProfiles = () => {
        navigate('/users');
        setIsMenuOpen(false);
    }
 
    // function to handle logout
    const handleLogout = () => {
        navigate("/login");
        localStorage.removeItem("token");
        setIsMenuOpen(false);
    };
    // function to handle todos navigation
    const handleTodos = () => {
        navigate("/todos");
        setIsMenuOpen(false);
    };
    // Fetch user data on component mount
    useEffect(() =>{
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login");
            return;
        }
        fetch("http://localhost:3000/user", {
            headers : {
                Authorization: `Bearer ${token}`
            },
        })
        .then(res => {
            if (res.status===401) {
                navigate("/login");
                return null;
            }
            return res.json();
        })
        .then(data => {
            if (data) {
                console.log(data);
                setUserData(data); // Set user data state
            }})
        .catch(err => console.error(err));
    },[navigate]);
    // Show loading state
    if (!userData) {
        return <div>Loading data...</div>;
    }
 
    return (
        <div className="App">
            <div className="pattern-container" id="pattern"></div>
            <div className="Entete">
                <div className="logo">
                    <Logo />
                </div>
                <div className="Settings" ref={menuRef}>
                    <button
                        className="setting-btn"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <span className="bar bar1"></span>
                        <span className="bar bar2"></span>
                        <span className="bar bar1"></span>
                    </button>

                    {isMenuOpen && (
                        <div className="settings-menu">
                            <button className="menu-item" onClick={handleTodos}>Todos</button>
                            <button className="menu-item" onClick={handleProfiles}>List of Users</button>
                            <button className="menu-item" onClick={handleContact}>Contact</button>
                            <button className="menu-item menu-item-danger" onClick={handleLogout}>Logout</button>
                            
                        </div>
                    )}
                </div>
            </div>
            <div className="profile-container">
                <div className="profile-card">
                    {/* Profile image with carrot picture */}
                    <div className="profile-picture">
                        <span className="carrot-avatar">🥕</span>
                    </div>
 
                    {/* User info */}
                    <div className="profile-info">
                        <div className="info-row">
                            <span className="info-label">Firstname</span>
                            <span className="info-value">{userData.firstname}</span>
                        </div>
 
                        <div className="info-row">
                            <span className="info-label">Name</span>
                            <span className="info-value">{userData.name}</span>
                        </div>
 
                        <div className="info-row">
                            <span className="info-label">Email</span>
                            <span className="info-value">{userData.email}</span>
                        </div>
 
                        <div className="info-row">
                            <span className="info-label">Member Since</span>
                            <span className="info-value">{userData.created_at.split("T")[0]}</span>
                        </div>
                    </div>
 
                    {/* Back button*/}
                    <button
                        className="back-button"
                        onClick={() => navigate('/todos')}
                    >
                        ← Revenir aux
                    </button>
                </div>
            </div>
 
        </div>
    );
}
export default Profile;