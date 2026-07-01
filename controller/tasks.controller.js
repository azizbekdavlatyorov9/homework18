const pool = require("../config/db");

const addTask = async (req, res) => {
  const {
    list_id,
    title,
    description,
    status,
  } = req.body;

  const task = await pool.query(
    `
    INSERT INTO tasks
    (list_id,title,description,status)
    VALUES($1,$2,$3,$4)
    RETURNING *
    `,
    [list_id, title, description, status]
  );

  res.status(201).json(task.rows[0]);
};

const updateTaskStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const task = await pool.query(
    `
    UPDATE tasks
    SET status=$1
    WHERE id=$2
    RETURNING *
    `,
    [status, id]
  );

  res.json(task.rows[0]);
};

const deleteTask = async (req, res) => {
  const { id } = req.params;

  await pool.query(
    "DELETE FROM tasks WHERE id=$1",
    [id]
  );

  res.json({
    message: "Task deleted",
  });
};

const getTasksByStatus = async (req, res) => {
  const { status } = req.query;

  const tasks = await pool.query(
    "SELECT * FROM tasks WHERE status=$1",
    [status]
  );

  res.json(tasks.rows);
};

const searchTask = async (req, res) => {
  const { title } = req.query;

  const tasks = await pool.query(
    `
    SELECT *
    FROM tasks
    WHERE title ILIKE $1
    `,
    [`%${title}%`]
  );

  res.json(tasks.rows);
};

const taskCount = async (req, res) => {
  const { id } = req.params;

  const result = await pool.query(
    `
    SELECT
      b.id,
      b.name,
      COUNT(t.id) as task_count
    FROM boards b
    LEFT JOIN lists l
      ON l.board_id=b.id
    LEFT JOIN tasks t
      ON t.list_id=l.id
    WHERE b.id=$1
    GROUP BY b.id
    `,
    [id]
  );

  res.json(result.rows[0]);
};

module.exports = {   
addTask,
updateTaskStatus,
deleteTask,
getTasksByStatus,
searchTask,
taskCount
}