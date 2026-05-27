import React, { useState } from "react";

// Function to decode JWT and extract user ID
function getUserIdFromToken(token) {
    try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        return payload.id;
    } catch (e) {
        console.error("Token invalide");
        return null;
    }
}

// Form component
function Form({ status, onClose, onSave }) {
    const token = localStorage.getItem("token");
    const userId = getUserIdFromToken(token);

    const [formData, setFormData] = useState({
        status,
        title: "",
        description: "",
        created_at: "",
        due_time: "",
        user_id: userId
    });

    const [error, setError] = useState("");

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle form submission
    const handleSubmit = async (e) => {
    e.preventDefault();

    if (
        !formData.title ||
        !formData.description ||
        !formData.created_at ||
        !formData.due_time ||
        !formData.user_id
    ) {
        setError("Veuillez remplir tous les champs");
        return;
    }

    const startDate = new Date(formData.created_at);
    const endDate = new Date(formData.due_time);
    if (endDate < startDate) {
    setError("La date de fin ne peut pas être antérieure à la date de début !");
    return;
    }

    const formattedData = {
        ...formData,
        created_at: `${formData.created_at} 00:00:00`,
        due_time: `${formData.due_time} 00:00:00`
    };

    console.log("DATA ENVOYÉE :", formattedData);

    // Send data to server
    try {
        const res = await fetch("http://localhost:3000/todos", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(formattedData)
        });

        const data = await res.json();
        console.log("Réponse serveur :", data);

        // Close form and refresh page on success
        if (onClose) {
            onClose();
            window.location.reload();
        }

    } catch (err) {
        console.error(err);
        setError("Erreur serveur");
    }
};

    return (
        <form className="overlay-form" onSubmit={handleSubmit}>
            <h2>New Task</h2>

            <div className="input-group">
                <span className="input-icon">Status : {status}</span>
            </div>

            <div className="input-group">
                <span className="input-icon">📝</span>
                <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    className="form-input"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    maxLength={50}
                />
            </div>

            <div className="input-group">
                <textarea
                    name="description"
                    placeholder="Task's Description"
                    className="form-input form-textarea"
                    value={formData.description}
                    onChange={handleChange}
                    rows={3}
                    required
                />
            </div>

            <div className="dates-container">
                <div className="date-group">
                    <label>Created at :</label>
                    <input
                        type="date"
                        name="created_at"
                        className="form-input"
                        value={formData.created_at}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="date-group">
                    <label>End at :</label>
                    <input
                        type="date"
                        name="due_time"
                        className="form-input"
                        value={formData.due_time}
                        onChange={handleChange}
                        min={formData.created_at}
                        required
                    />
                </div>
            </div>

            <button type="submit" className="button"> 
                SAVE
            </button>

            {error && <p style={{ color: "red" }}>{error}</p>}
        </form>
    );
}

export default Form;
