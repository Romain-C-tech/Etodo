import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./css/register.css";
import "./css/login.css";
import "./css/todo.css";
import "./css/user.css";
import "./css/Overlay.css";
import "./css/form.css";
import "./css/viewTask.css";
import "./css/users.css";
import Login from "./pages/Login";
import Register from "./pages/Register";
import User from "./pages/User"
import Todos from "./pages/todos";
import Contact from "./pages/Contacter";
import Profiles from "./pages/Users";
import UserIdProfile from "./pages/User_id.jsx";
import UserEmailProfile from "./pages/User_email.jsx";
import NotFound from "./pages/notFound";


function App() {
  // Define application routes
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/todos" element={<Todos />} />
        <Route path="/user" element={<User />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/users" element={<Profiles />} />
        <Route path="/users/:id" element={<UserIdProfile />} />
        <Route path="/users/:email" element={<UserEmailProfile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
