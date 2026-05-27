import React from "react";
import "../css/viewTask.css";

// ViewTask component
function ViewTask({ task, onClose, onEdit, onDelete }) {
    if (!task) return null;

    return (
        <div className="view-task-container-task">
            <h2 className="view-title">Task's Details</h2>

            <div className="view-field">
                <span className="view-label">Title</span>
                <div className="input-field view-value">{task.title}</div>
            </div>

            <div className="view-field">
                <span className="view-label">Description</span>
                <div className="input-field view-value">{task.description}</div>
            </div>

            <div className="view-field">
                <span className="view-label">Status</span>
                <div className="input-field view-value">{task.status}</div>
            </div>

            <div className="view-field">
                <span className="view-label">Created the</span>
                <div className="input-field view-value">{task.created_at.split("T")[0]}</div>
            </div>

            <div className="view-field">
                <span className="view-label">For the </span>
                <div className="input-field view-value">{task.due_time.split("T")[0]}</div>
            </div>
            <div className="buttons">
                <button className="button" onClick={onClose}>
                    Close
                </button>

                <button className="button-Modifier" onClick={() => onEdit(task)}>
                    Edit
                </button>

                <button className="button-Delete" onClick={() => onDelete(task)}>DELETE</button>      
            </div>
        </div>
    );
}

export default ViewTask;