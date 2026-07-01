const pool = require("../config/db")
const { get } = require("../router/boards.routes")

const getAllBoards = async(req, res) => {
  const boards = await pool.query(`select * from tasks`)

  res.status(200).json({
    status: "success",
    data: boards.rows
  })
}

const AddBoard = async(req, res) => {
  const {title, description} = req.body

  await pool.query(`insert into tasks(title, description) values($1, $2) returning *`, [title, description])

  res.status(201).json({
    status: "success",
    message: "Board added successfully"
  })
}

const getOneBoard = async(req, res) => {
  const {id} = req.params
  const board = await pool.query(`select * from tasks where id=$1`, [id])
  res.status(200).json({
    status: "success",
    data: board.rows[0]
  })
}

const updateBoard = async(req, res) => {
  const {id} = req.params
 const {title, description} = req.body
  await pool.query(`update tasks set title=$1, description=$2 where id=$3`, [title, description, id])
  res.status(200).json({
    message: "Board updated successfully"
  })
}                           

const deleteBoard = async(req, res) => {
  const {id} = req.params
  await pool.query(`delete from tasks where id=$1`, [id])
  res.status(200).json({
    message: "Board deleted successfully"
  })
};

const statistics = async (req, res) => {
  const { id } = req.params;

  const result = await db.query(
    `
    SELECT
    COUNT(*) total,

    COUNT(*) FILTER(
      WHERE status='Pending'
    ) pending,

    COUNT(*) FILTER(
      WHERE status='In Progress'
    ) progress,

    COUNT(*) FILTER(
      WHERE status='Done'
    ) done

    FROM tasks t
    JOIN lists l
      ON t.list_id=l.id
    WHERE l.board_id=$1
    `,
    [id]
  );

  res.json(result.rows[0]);
};

module.exports = {
  getAllBoards,
  AddBoard,
  getOneBoard,
  updateBoard,
  deleteBoard,
  statistics
}



