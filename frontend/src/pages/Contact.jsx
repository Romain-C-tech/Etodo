import React, { useState } from "react";
import { Link } from "react-router-dom";
import Logo from '../components/Logo';

// Contact page
function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    
    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
            setError("Please fill in all fields");
            setSuccess(false);
        } else {
            setError("");
            setSuccess(true);
            console.log("Message sent:", formData);
            // Reset forms after submit
            setTimeout(() => {
                setFormData({
                    name: "",
                    email: "",
                    subject: "",
                    message: ""
                });
                setSuccess(false);
            }, 3000);
        }
    };

    return (
        <div className="App">
            <div className="pattern-container" id="pattern"></div>
            <div className="logo">
                <Logo />
            </div>
            <section className="content">
                <div className="register-box">
                    <h2>Contact Us</h2>
                    <form onSubmit={handleSubmit}>
                        <input 
                            type="text" 
                            name="name" 
                            placeholder="Your name" 
                            value={formData.name} 
                            onChange={handleChange} 
                        /><br />
                        <input 
                            type="email" 
                            name="email" 
                            placeholder="Your email" 
                            value={formData.email} 
                            onChange={handleChange} 
                        /><br />
                        <input 
                            type="text" 
                            name="subject" 
                            placeholder="Subject" 
                            value={formData.subject} 
                            onChange={handleChange} 
                        /><br />
                        <textarea 
                            name="message" 
                            placeholder="Your message" 
                            value={formData.message} 
                            onChange={handleChange}
                            rows="5"
                            style={{
                                width: "200px",
                                margin: "5px",
                                padding: "10px",
                                borderRadius: "8px",
                                border: "none",
                                fontFamily: "'Poppins', sans-serif",
                                resize: "vertical"
                            }}
                        ></textarea><br />
                        <button type="submit">Send</button><br />
                        {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
                        {success && <p style={{ color: "#4ade80", marginTop: "10px", fontWeight: "bold" }}>✓ Message sent successfully!</p>}
                        <p style={{ marginTop: "20px", color: "white" }}>
                            Back to home
                            <Link to="/todos" style={{ color: "#fff", fontWeight: "bold", textDecoration: "underline", marginLeft: "5px" }}>
                                TodoYourCarrot 🥕
                            </Link>
                        </p>
                    </form>
                </div>
            </section>

            <footer className="Credits">
                    <div>
                    Site made by Team Carrot <br /> 
                    📧 contact@team-carrot.example | 📞 +33 1 23 45 67 89
                </div>
            </footer>
        </div>
    );
}

export default Contact;
