// src/models/Task.js
require('dotenv').config(); // Make sure to read .env variables
const mysql = require('mysql2/promise');

// Create the connection pool ONCE.
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'todo_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});


class Task {
  static async getAll() {
    const [rows] = await pool.execute('SELECT * FROM tasks ORDER BY createdAt DESC');
    return rows;
  }

   static async create(description, dueDate) { // Accept dueDate as a parameter
    const sql = 'INSERT INTO tasks (description, dueDate) VALUES (?, ?)';
    const [result] = await pool.execute(sql, [description, dueDate]);
    return result;
  }

  static async toggleComplete(id) {
    const [rows] = await pool.execute('SELECT completed FROM tasks WHERE id = ?', [id]);
    if (rows.length > 0) {
        const newStatus = !rows[0].completed;
        await pool.execute('UPDATE tasks SET completed = ? WHERE id = ?', [newStatus, id]);
    } else {
        throw new Error('Task not found');
    }
  }

  static async delete(id) {
    const [result] = await pool.execute('DELETE FROM tasks WHERE id = ?', [id]);
    return result;
  }
}

module.exports = Task;