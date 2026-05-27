import React, { useState, useEffect } from "react";
import {useNavigate, useParams} from "react-router-dom";
import Logo from '../components/Logo';
import { Overlay } from "../components/Overlay";
import EditFormByEmail from "../components/Editformbyemail";

// UserEmailProfile page
function UserEmailProfile() {
    // State variables
    const [userData, setUserData] = useState("");
    const [isOverlayOpen,setisOverlayOpen] = useState(false);
    const navigate = useNavigate();
    const  params  = useParams();
    const email = params.email;
    // Fetch user data on component mount
    useEffect(() =>{
        const token = localStorage.getItem("token");
        
        
        if (!token) {
            navigate("/login");
            return;
        }
        if (!email) {
            return;
        }
        fetch(`http://localhost:3000/users/${email}`, {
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
    },[email,navigate]);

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
                            <EditFormByEmail setisOverlayOpen={setisOverlayOpen}/>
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
export default UserEmailProfile;