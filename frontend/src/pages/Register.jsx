import React, { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import Logo from '../components/Logo';

// Register page
function Register() {
    const [formData, setFormData] = useState({
        email: "",
        name: "",
        firstname: "",
        password: ""
    });
    const [error, setError] = useState("");
    const navigate = useNavigate();
    
    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.email || !formData.password || !formData.firstname || !formData.name) {
            setError("Please fill in all fields");
        } else {
            setError("");
        }
        // Send registration data to server
        try {
            const res = await fetch("http://localhost:3000/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

                if (!res.ok) {
                setError(data.message || "Invalid credentials");
                return;
            }
            // On successful registration, navigate to login page
            navigate("/login");
        } catch (err) {
            console.error(err);
            setError("Server error");
        }
    };

    return (
        <div className="App">
            <div className="pattern-container" id="pattern"></div>
            <div className= "logo">
                <Logo />
            </div>
            <section className="content">
                <div className="register-box">
                    <h2>Register</h2>
                    <form onSubmit={handleSubmit}>
                        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} /><br />
                        <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} /><br />
                        <input type="text" name="firstname" placeholder="first name" value={formData.firstname} onChange={handleChange} /><br />
                        <input type="text" name="name" placeholder="Last name" value={formData.name} onChange={handleChange} /><br />
                        <button type="submit">Register</button><br />
                        <p style={{ marginTop: "20px", color: "white" }}>
                            Already have an account?
                            <Link to="/login" style={{ color: "#fff", fontWeight: "bold", textDecoration: "underline", marginLeft: "5px" }}>
                                Log in 🥕
                            </Link>
                        </p>
                    </form>
                    {error && <p style={{ color: "red" }}>{error}</p>}
                </div>
            </section>

            <footer className="Credits"><div>Site made by Team Carrot <br /> Contact us here: <Link to="/contact" style={{ color: "#fff", fontWeight: "bold", textDecoration: "underline", marginLeft: "5px" }}>
                                Contact us 🥕   
                            </Link></div></footer>
        </div>
    );
}

export default Register;