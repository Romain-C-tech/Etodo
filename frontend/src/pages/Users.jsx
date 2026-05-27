import React, { useState,useRef, useEffect } from "react";
import {useNavigate} from "react-router-dom";
import "../css/users.css";
import Logo from '../components/Logo';
 // Profiles page
function Profiles() {
    // State variables
    const [usersData, setUsersData] = useState(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef(null);
    const navigate = useNavigate();

    // function to handle contact navigation
    const handleContact = () => {
        navigate('/contact');
        setIsMenuOpen(false);
    };
    // function to handle profile navigation
    const handleProfile = () => {
        navigate('/user');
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
    // Fetch users data on component mount
    useEffect(() =>{
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login");
            return;
        }
        fetch("http://localhost:3000/users", {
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
                console.table(data);
                setUsersData(data); // Set users data state
            }})
        .catch(err => console.error(err));
    },[navigate]);
 
    // Show loading state
    if (!usersData) {
        return <div>Loading data...</div>;
    };
 
    return (
        <div className="App">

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
                            <button className="menu-item" onClick={handleProfile}>Profile</button>
                            <button className="menu-item" onClick={handleContact}>Contact</button>
                            <button className="menu-item menu-item-danger" onClick={handleLogout}>Logout</button>
                            
                        </div>
                    )}
                </div>
            </div>
            <h1 className="Title-users">Users List</h1>
            <div className="users-container">
                <ul>
                    {usersData.map((user) => (
                        <div class="profile-info-users">
                            <div class="info-row">
                                <span class="info-label-users">Fristname</span>
                                <span class="info-value-users">{user.firstname}</span>
                            </div>
    
                            <div class="info-row">
                                <span class="info-label-users">Name</span>
                                <span class="info-value-users">{user.name}</span>
                            </div>
    
                            <div class="info-row">
                                <span class="info-label-users">Email</span>
                                <span class="info-value-users">{user.email}</span>
                            </div>
                        </div>
                    ))}
                </ul>
            </div>
        </div>
    );
}
export default Profiles;