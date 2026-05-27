import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from '../components/Logo';

// Login page
function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (email === "" || password === "") {
            setError("Please fill in all fields");
            return;
        } else {
            setError("");
            console.log("Login attempt:", email, password);
        }

        // Send login data to server
        try {
            const res = await fetch("http://localhost:3000/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.message || "Invalid credentials");
                return;
            }

            // Save token and navigate to todos page
            localStorage.setItem("token", data.token);
            navigate("/todos");
            
        } catch (err) {
            console.error(err);
            setError("Server error");
        }
    };

    return (
        <div className="App">
            <div className="pattern-container" id="pattern"></div>
            <Logo />
            <section className="content">
                <h1 className="title">Welcome to TodoYourCarotte 🥕</h1>
                <div className="title-shadow"></div>
                <div className="login-box">
                    <h2>LOGIN</h2>
                    <form onSubmit={handleSubmit}>
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <br />
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <br />
                        <button type="submit">LOGIN</button>
                        <br />
                        <p style={{ marginTop: "20px", color: "white" }}>
                            Don't have an account?
                            <Link to="/register" style={{ color: "#fff", fontWeight: "bold", textDecoration: "underline", marginLeft: "5px" }}>
                                Sign up 🥕
                            </Link>
                        </p>
                    </form>
                    {error && <p style={{ color: "red" }}>{error}</p>}
                </div>
            </section>
        </div>
    );
}

export default Login;