import React, { useState } from "react";
import {useParams } from "react-router-dom";
import { useEffect } from "react";

// EditFormByEmail component
function EditFormByEmail({setisOverlayOpen , onUpdate}) {
    const [formData, setFormData] = useState({
            email: "",
            name: "",
            firstname: ""
        });
    const [error, setError] = useState("");
    const token = localStorage.getItem("token");
    const  params  = useParams();
    const email = params.email;

    // function to handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // function to handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.email || !formData.firstname || !formData.name) {
            setError("Veuillez remplir tous les champs");
        } else {
            setError("");
            console.log("Modified Info: ", formData);
        }
        try {
            const res = await fetch(`http://localhost:3000/users/${email}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization : `Bearer ${token}`
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.message || "Identifiants incorrects");
                return;
            }
            setFormData({
                email: data.email,
                firstname: data.firstname,
                name: data.name
            });

            if (onUpdate) onUpdate(data);

            setisOverlayOpen(false);
        } catch (err) {
            console.error(err);
            setError("Erreur serveur");
        }
    };
    
    // Fetch user data on component mount
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await fetch(`http://localhost:3000/users/${email}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const data = await res.json();
                if (res.ok) setFormData({
                    email: data.email,
                    name: data.name,
                    firstname: data.firstname
                });
            } catch (err) {
                console.error(err);
                setError("Cant fetch user data");
            }
        };
        fetchUser();
    }, [email, token]);


    return (
        <>
            <form className="overlay-form" onSubmit={handleSubmit}>
                <h2>Edit User</h2>

                <div className="input-group">
                    <span className="input-icon">📝</span>
                    <input 
                        type="text" 
                        name="firstname"
                        placeholder="firstname" 
                        className="form-input"
                        value={formData.firstname}
                        onChange={handleChange}
                    />
                </div>

                <div className="input-group">
                    <span className="input-icon">📄</span>
                    <input
                        type="text"                
                        name="name"
                        placeholder="name" 
                        className="form-input form-input"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </div>

                <div className="input-group">
                    <span className="input-icon">📄</span>
                    <input
                        type="text"                
                        name="email"
                        placeholder="email" 
                        className="form-input form-input"
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>

                <button type="submit" className="button">
                    SAVE MODIFICATIONS
                </button>
            </form>
            {error && <p style={{ color: "red" }}>{error}</p>}
        </>
);}

export default EditFormByEmail;