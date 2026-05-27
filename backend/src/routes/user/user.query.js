const connection = require('../../config/db');

async function GetUserInfo(userId) {
    const [user] = await connection.execute("SELECT * FROM user WHERE id = ?",[userId]);
    return user;
};

async function GetUsersInfo() {
    const [users] = await connection.execute("SELECT * FROM user");
    return users;
};
async function GetUserTasks(userId) {
    const [tasks] = await connection.execute("SELECT * FROM todo WHERE user_id = ?",[userId]);
    return tasks[0];
};

async function GetUserInfoById(id) {
    const [result] = await connection.execute("SELECT * FROM user WHERE id = ?",[id]);
    return result;
};

async function GetUserInfoByEmail(email) {
    const [result] = await connection.execute("SELECT * FROM user WHERE email = ?",[email]);
    return result;
}
async function PutUserInfoById(id,data) {
    const keys = Object.keys(data);
    const values = Object.values(data);
    const setClause = keys.map((keys) => `${keys} = ?`).join(", ");
    const [result] = await connection.execute(`UPDATE user SET ${setClause} WHERE id = ?`, [...values, id]);
    return result;
}
async function PutUserInfoByEmail(email,data) {
    const keys = Object.keys(data);
    const values = Object.values(data);
    const setClause = keys.map((keys) => `${keys} = ?`).join(", ");
    const [result] = await connection.execute(`UPDATE user SET ${setClause} WHERE email = ?`, [...values, email]);
    return result;
}
async function DelUserInfoById(id) {
    const [users] = await connection.execute("SELECT * FROM user WHERE id = ?", [id]);
    if (users.length > 0) {
      await db.query("DELETE FROM todo WHERE user_id = ?", [id]);
      await db.query("DELETE FROM user WHERE id = ?", [id]);
      return {msg:`Succesfully deleted record number : ${id}`};
    } else {
      return {msg:"User Not Found"};
    }
}
  

module.exports = {
    GetUserInfo,
    GetUsersInfo,
    GetUserTasks,
    GetUserInfoByEmail,
    GetUserInfoById,
    PutUserInfoById,
    PutUserInfoByEmail,
    DelUserInfoById
  };