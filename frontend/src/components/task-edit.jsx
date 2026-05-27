import React, { useState, useEffect } from "react";

// TaskEdit component
function TaskEdit({ task, onClose, onSave }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "todo",
    due_time: ""
  });

  const [error, setError] = useState("");

  // Populate form data when task prop changes
  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || "",
        description: task.description || "",
        status: task.status || "todo",
        due_time: task.due_time ? task.due_time.split("T")[0] : ""
      });
    }
  }, [task]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.description || !formData.status) {
      setError("Veuillez remplir tous les champs");
      return;
    }

    // Send updated data to server
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`http://localhost:3000/todos/${task.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Erreur modification");
        return;
      }

      if (onSave) onSave();
      onClose();
      
    } catch (err) {
      console.error(err);
      setError("Erreur serveur");
    }
  };

  return (
    <>
      <form className="overlay-form" onSubmit={handleSubmit}>
        <h2>Modify the task</h2>

        <div className="input-group">
          <input
            type="text"
            name="title"
            placeholder="Titre"
            className="form-input"
            value={formData.title}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <input
            type="text"
            name="description"
            placeholder="Description"
            className="form-input"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <select
            name="status"
            className="form-input"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="not started">Not Started</option>
            <option value="todo">Todo</option>
            <option value="in progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div className="input-group">
          <input
            type="date"
            name="due_time"
            className="form-input"
            value={formData.due_time}
            min={new Date().toISOString().split("T")[0]}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          className="button"
          disabled={!formData.title || !formData.description || !formData.status}
        >
          SAVE MODIFICATIONS
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </>
  );
}

export default TaskEdit;
