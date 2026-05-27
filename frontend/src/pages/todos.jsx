import React, { useState, useRef, useEffect,useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Logo from '../components/Logo';
import { Overlay } from "../components/Overlay";
import '../css/todo.css';
import Form from "../components/form";
import Task from "../components/task";
import TaskEdit from "../components/task-edit";
import ViewTask from "../components/View-task";

// Todo page
function Todo() {
    // State variables
    const [isEditTaskOpen, setIsEditTaskOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const [isTaskDetailOpen, setIsTaskDetailOpen] = useState(false);
    const [isOverlayNotStartedOpen, setisOverlayNotStartedOpen] = useState(false);
    const [isOverlayTodoOpen, setisOverlayTodoOpen] = useState(false);
    const [isOverlayInProgressOpen, setisOverlayInProgressOpen] = useState(false);
    const [isOverlayDoneOpen, setisOverlayDoneOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [TaskData, setTasksData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const menuRef = useRef(null);
    const navigate = useNavigate();

    // fetch tasks from server
    const fetchTasks = useCallback(async () => {

        // Protect route
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login");
            return;
        }

        // Fetch tasks
        try {
            const res = await fetch("http://localhost:3000/todos", {
                headers: {
                    Authorization: `Bearer ${token}`
                },
            });

            if (res.status === 401) {
                navigate("/login");
                return;
            }

            const data = await res.json();
            setTasksData(data);
            setIsLoading(false);
        } catch (err) {
            console.error(err);
            setIsLoading(false);
        }
    },[navigate]);

    // Load tasks on component mount
    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);
    

    // function to handle task saved
    const handleTaskSaved = () => {
        fetchTasks(); // Recharger les tâches
    };

    // filter tasks by status
    const notStartedTasks = TaskData.filter(task => task.status === "not started");
    const todoTasks = TaskData.filter(task => task.status === "todo");
    const inProgressTasks = TaskData.filter(task => task.status === "in progress");
    const doneTasks = TaskData.filter(task => task.status === "done");

    // Handlers for menu options
    const handleProfile = () => {
        navigate('/user');
        setIsMenuOpen(false);
    };

    // Handlers for menu options
    const handleContact = () => {
        navigate('/contact');
        setIsMenuOpen(false);
    };
    // Handlers for menu options
    const handleProfiles = () => {
        navigate('/users');
        setIsMenuOpen(false);
    }
    // Handlers for menu options
    const handleLogout = () => {
        navigate("/login");
        localStorage.removeItem("token");
        setIsMenuOpen(false);
    };
    // handlers for menu options
    const handleTaskClick = (task) => {
        setSelectedTask(task);
        setIsTaskDetailOpen(true);
    };

    const handleEditTask = (task) => {
        setIsTaskDetailOpen(false);
        setSelectedTask(task);
        setIsEditTaskOpen(true);
    };

    // Show loading state
    if (isLoading) {
        return <div>Loading data...</div>;
    }
    
    // function to handle task deletion
    const handleDeleteTask = async (task) => {
        const token = localStorage.getItem("token");
        if (!token) return alert("Vous devez être connecté");

        if (!window.confirm("Êtes-vous réelement sûr de vouloir supprimer cette tâche ?")) return;

        try {
            const res = await fetch(`http://localhost:3000/todos/${task.id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`
            }
            });

            const data = await res.json();
            console.log("Réponse suppression :", data);

            if (!res.ok) {
            alert(data.message || "Erreur lors de la suppression");
            return;
            }

            // Update task list after deletion
            setTasksData(prev => prev.filter(t => t.id !== task.id));
            setIsTaskDetailOpen(false); // close detail view

        } catch (err) {
            console.error(err);
            alert("Erreur serveur");
        }
    };

    return (
        <div className="App">
            <div className="pattern-User" id="pattern"></div>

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
                            <button className="menu-item" onClick={handleProfile}>Profile</button>
                            <button className="menu-item" onClick={handleContact}>Contact</button>
                            <button className="menu-item" onClick={handleProfiles}>List of Users</button>
                            <button className="menu-item menu-item-danger" onClick={handleLogout}>Logout</button>
                            
                        </div>
                    )}
                </div>
            </div>

            <div className="App-container">
                {/* Not Started */}
                <section className="profile-info">
                    <div className="info-row">
                        <h3>Not Started</h3>
                        <button className="add-todo-btn" onClick={() => setisOverlayNotStartedOpen(true)}>+</button>
                    </div>
                    <div className="tasks-list">
                        {notStartedTasks.map((task) => (
                            <Task key={task.id} task={task} onClick={handleTaskClick} />
                        ))}
                    </div>
                    <Overlay isOpen={isOverlayNotStartedOpen} onClose={() => setisOverlayNotStartedOpen(false)}>
                        <Form 
                            status="not started" 
                            onClose={() => setisOverlayNotStartedOpen(false)}
                            onSave={handleTaskSaved}
                        />
                    </Overlay>
                </section>

                {/* Todo */}
                <section className="profile-info">
                    <div className="info-row">
                        <h3>Todo</h3>
                        <button className="add-todo-btn" onClick={() => setisOverlayTodoOpen(true)}>+</button>
                    </div>
                    <div className="tasks-list">
                        {todoTasks.map((task) => (
                            <Task key={task.id} task={task} onClick={handleTaskClick} />
                        ))}
                    </div>
                    <Overlay isOpen={isOverlayTodoOpen} onClose={() => setisOverlayTodoOpen(false)}>
                        <Form 
                            status="todo" 
                            onClose={() => setisOverlayTodoOpen(false)}
                            onSave={handleTaskSaved}
                        />
                    </Overlay>
                </section>

                {/* In Progress */}
                <section className="profile-info">
                    <div className="info-row">
                        <h3>In Progress</h3>
                        <button className="add-todo-btn" onClick={() => setisOverlayInProgressOpen(true)}>+</button>
                    </div>
                    <div className="tasks-list">
                        {inProgressTasks.map((task) => (
                            <Task key={task.id} task={task} onClick={handleTaskClick} />
                        ))}
                    </div>
                    <Overlay isOpen={isOverlayInProgressOpen} onClose={() => setisOverlayInProgressOpen(false)}>
                        <Form 
                            status="in progress" 
                            onClose={() => setisOverlayInProgressOpen(false)}
                            onSave={handleTaskSaved}
                        />
                    </Overlay>
                </section>

                {/* Done */}
                <section className="profile-info">
                    <div className="info-row">
                        <h3>Done</h3>
                        <button className="add-todo-btn" onClick={() => setisOverlayDoneOpen(true)}>+</button>
                    </div>
                    <div className="tasks-list">
                        {doneTasks.map((task) => (
                            <Task key={task.id} task={task} onClick={handleTaskClick} />
                        ))}
                    </div>
                    <Overlay isOpen={isOverlayDoneOpen} onClose={() => setisOverlayDoneOpen(false)}>
                        <Form 
                            status="done" 
                            onClose={() => setisOverlayDoneOpen(false)}
                            onSave={handleTaskSaved}
                        />
                    </Overlay>
                </section>
            </div>
            <Overlay isOpen={isTaskDetailOpen} onClose={() => setIsTaskDetailOpen(false)}>
                <ViewTask 
                    task={selectedTask}
                    onClose={() => setIsTaskDetailOpen(false)}
                    onEdit={handleEditTask}
                    onDelete={handleDeleteTask}
                />
            </Overlay>


            <Overlay
                isOpen={isEditTaskOpen}
                onClose={() => setIsEditTaskOpen(false)}
            >
                <TaskEdit
                    task={selectedTask}
                    onClose={() => setIsEditTaskOpen(false)}
                    onSave={handleTaskSaved}
                />
            </Overlay>
        </div>
    );
}

export default Todo;