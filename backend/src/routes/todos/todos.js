const express = require('express')
const auth = require("../../middleware/auth.js");
const router = express.Router();
const {GetTodosInfo,GetTodoInfo,PostTodoInfo,PutTodoInfo,DelTodoInfoById} = require('./todos.query')

// GET /todos
router.get('/todos', auth, async (req, res) => {
    try {
        const todos = await GetTodosInfo(); 
        res.status(200).json(todos);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// GET /todos/:id
router.get('/todos/:id', auth, async (req, res) => {
    try {
        const id = req.params.id;
        const todo = await GetTodoInfo(id);
        res.status(200).json(todo);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// POST /todos
router.post('/todos', auth, async (req, res) => {
    try {
        const id = req.user.id;
        const data = req.body;
        if (!data) {
            return res.status(400).json({ message: "No data provided" });
        }
        const result = await PostTodoInfo(data); 
        res.status(201).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});


// PUT /todos/:id
router.put('/todos/:id', auth, async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;
        const todo = await PutTodoInfo(id, data); 
        res.status(200).json(todo);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// DELETE /todos/:id
router.delete('/todos/:id', auth, async (req, res) => {
    try {
        const id = req.params.id;
        const todo = await DelTodoInfoById(id);
        res.status(200).json(todo);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;