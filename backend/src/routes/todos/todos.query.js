const connection = require('../../config/db');

// function GetTodosInfo --> return query result --> SELECT user's task
async function GetTodosInfo() {
    const [todos] = await connection.execute("SELECT * FROM todo");
    return todos;
};

// function GetTodoInfo --> return query result --> SELECT ?
async function GetTodoInfo(userId) {
    const [todo] = await connection.execute("SELECT * FROM todo WHERE user_id = ?",[userId]);
    return todo[0];
};

// function PutTodoInfo --> return query result --> Updating database info
async function PutTodoInfo(id,data) {
    const keys =Object.keys(data);
    const values = Object.values(data);
    const dico = keys.map((keys) => `${keys} = ?`).join(", ");
    const [result] = await connection.execute(`UPDATE todo SET ${dico} WHERE id = ?`,[...values,id]);
    return result;
};

// function DelTodoInfoById --> return query result --> Delete todo with id
async function DelTodoInfoById(id) {
  try {
    // Use the correct table name 'todo' and correct connection object
    const [todos] = await connection.execute("SELECT * FROM todo WHERE id = ?", [id]);
    
    if (todos.length > 0) {
      await connection.execute("DELETE FROM todo WHERE id = ?", [id]);
      return { msg: `Successfully deleted record number: ${id}` };
    } else {
      return { msg: "Todo Not Found" };
    }

  } catch (err) {
    console.error("Error while deleting todo:", err);
    throw new Error("Database error while deleting todo");
  }
}

// function PostTodoInfo --> return query result --> Create new todo
async function PostTodoInfo(data) {
    const {status,title,description,created_at,user_id,due_time} = data;

    const [result] = await connection.execute(
        'INSERT INTO todo (status,title,description,created_at,user_id,due_time) VALUES (?,?,?,?,?,?)',
        [status,title,description,created_at,user_id,due_time]
    );

    return result;
}

  
  

module.exports = {
    GetTodosInfo,
    GetTodoInfo,
    PutTodoInfo,
    DelTodoInfoById,
    PostTodoInfo,
  };