import React, { useState,useRef, useEffect } from "react";
import {useNavigate, useParams} from "react-router-dom";
import Logo from '../components/Logo';
import { Overlay } from "../components/Overlay";
import EditForm from "../components/Editform";

// UserIdProfile page
function UserIdProfile() {
    const [userData, setUserData] = useState("");
    const [isOverlayOpen,setisOverlayOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef(null);
    const navigate = useNavigate();
    const  params  = useParams();
    const id = params.id;
    // Fetch user data on component mount
    useEffect(() =>{
        const token = localStorage.getItem("token");
                
        if (!token) {
            navigate("/login");
            return;
        }
        if (!id) {
            return;
        }
        fetch(`http://localhost:3000/users/${id}`, {
            method: 'GET',
            headers : {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json'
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
                setUserData(data); // Set user data state
            }})
        .catch(err => console.error(err));        
    },[id,navigate]);
    // Show loading state
    if (!userData) {
        return <div>Loading data...</div>;
    }
    // Close menu when clicking outside
    const handleContact = () => {
        navigate('/contact');
        setIsMenuOpen(false);
    };
    // function to handle profile navigation
    const handleProfile = () => {
        navigate('/user');
        setIsMenuOpen(false);
    }
    // function to handle users list navigation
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
                            <button className="menu-item" onClick={handleProfile}>Profile</button>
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
                    <div className="profile-info" >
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
                    <div>
                        <Overlay isOpen={isOverlayOpen} onClose={() => setisOverlayOpen(!isOverlayOpen)}>
                            <EditForm setisOverlayOpen={setisOverlayOpen}/>
                        </Overlay>
                    </div>

                    {/* Back button*/}
                    <button className="back-button" onClick={() => navigate('/users')}>
                        ← Go back
                    </button>
                    {/* Edit button*/}
                    <button className="edit-button" onClick={() => setisOverlayOpen(!isOverlayOpen)}>
                        ← Go Edit
                    </button>

                </div>
            </div>

        </div>
    );
}
export default UserIdProfile;