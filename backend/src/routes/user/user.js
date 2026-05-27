const express = require("express");
const auth = require("../../middleware/auth.js");
const {GetUserTasks,GetUsersInfo,GetUserInfo,PutUserInfoById,PutUserInfoByEmail,GetUserInfoByEmail,GetUserInfoById,DelUserInfoById} = require("./user.query.js");
const { json } = require("body-parser");
const router = express.Router();

// Route (protected) GET /user = view the connected user information
router.get("/user", auth, async (req, res) => {
    try {
      const userId = req.user.id;
      const [user] = await GetUserInfo(userId);
      res.status(200).json(user);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error"});
    }
  });
// Route (protected) GET /users = view all users information
router.get("/users", auth, async (req, res) => {
    try {
      const users = await GetUsersInfo();
      res.status(200).json(users);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error"});
    }
  });
  
// Route (protected) GET /user/todos = view all user tasks
  router.get("/user/todos", auth, async (req, res) => {
    try {
      const userId = req.user.id;
      const [tasks] = await GetUserTasks(userId);
      res.status(200).json(tasks);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    } 
  });

// Route (protected) GET /users/:id = view user information by id
router.get("/users/:id",auth,async(req,res,next) => {
    try {
        const id = req.params.id;
        if (!/^\d+$/.test(req.params.id)) return next();
        const [result] = await GetUserInfoById(id);
        res.status(200).json(result);
    }catch(err) {
        console.error(err);
        res.status(500).json({message: 'Server error'});
    }
});

// Route (protected) GET /users/:email = view user information by email
router.get("/users/:email",auth,async(req,res) => {
    try {
        const email = req.params.email;
        const [result] = await GetUserInfoByEmail(email);
        res.status(200).json(result);
    }catch(err) {
        console.error(err);
        res.status(500).json({message: 'Server errror'});
    }
});

// Route (protected) PUT /users/:id = update user information by id
router.put("/users/:id",auth,async (req, res,next) => {
    try {
        const id = req.params.id;
        if (!/^\d+$/.test(req.params.id)) return next();
        const data = req.body;
        const result = await PutUserInfoById(id, data);

        res.status(200).json(result);
    }catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Route (protected) PUT /users/:email = update user information by email
router.put("/users/:email",auth,async (req, res) => {
  try {
      const email = req.params.email;
      const data = req.body;
      console.log("Updating user with email:", email, "with data:", data);
      const result = await PutUserInfoByEmail(email, data);

      res.status(200).json(result);
  }catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server error' });
  }
});

// Route (protected) DELETE /users/:id = delete user information
router.delete('/user/:id',auth,async(req,res) => {
  try {
      const id = req.params.id;
      const [todo] = await DelUserInfoById(id);
      res.status(200).json(todo);
  } catch (err) {
      console.error(err);
      res.status(500).json({message:'Server error'});
  }
});
module.exports= router;