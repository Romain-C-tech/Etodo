import React from "react";
import '../css/task.css';

// Task component
function Task({ task, onClick }) {
    return (
        <div className="task-card" onClick={() => onClick(task)}>
            <h4 ><span style={{ fontWeight: 'normal' }}>Title : </span>{task.title}</h4>
        </div>
    );
}
export default Task;