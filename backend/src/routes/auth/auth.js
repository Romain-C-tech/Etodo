const express = require('express');
const router = express.Router();
const connection = require('../../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Route /login + create access token 
router.post('/login', async (req, res) => {
    const {email,password} = req.body;

      try {
          const [rows] = await connection.execute(
              'SELECT * FROM user WHERE email = ?',
              [email]
          );
          if (rows.length === 0) {
              return res.status(401).json({ msg: "No token, authorization denied"}
              );
          }
          const user = rows[0];
          const match = await bcrypt.compare(password, user.password);
          if (!match) {
              return res.status(401).json({ message: 'Invalid firstname or password'});
          }
          const accessToken = jwt.sign(
            { id: user.id, email: user.email },
            process.env.SECRET
        );
        
          return res.status(200).json({"token": accessToken});
      } catch (err) {
          console.error(err);
          res.status(500).json({ message: 'Database error', error: err });
      }
});
  
// Route /register = verify forms with data in database
router.post('/register', async (req, res) => {
    const {firstname,password,email,name} = req.body;
    
    try {
        if (!firstname || !password || !email || !name) {
            return res.status(400).json({ message: "Firstname,password,email and name are required"});
        };
          
        const [exist] = await connection.execute(
            'SELECT * FROM user WHERE email = ?',
            [email]
        );
        if (exist.length>0) {
            return res.status(409).json({"msg":"Account already exists"})
        }else {
            const hashedPassword = await bcrypt.hash(password, 10);
            const [result] = await connection.execute(
                'INSERT INTO user (firstname,password,email,name) VALUES (?,?,?,?)',
                [firstname,hashedPassword,email,name]
            );
            const accessToken = jwt.sign(
                { id: result.insertId, email },
                process.env.SECRET
            );            
            return res.status(200).json({"token": accessToken});
        };
    }catch (err) {
        console.error("SQL Error:", err);
        res.status(500).json({ message: 'Database error', error: err.message });
    }
});

module.exports = router;