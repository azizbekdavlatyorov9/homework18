const {Router} = require("express")
const { getAllBoards, getOneBoard, AddBoard, updateBoard, deleteBoard, statistics } = require("../controller/boards.controller")


const boardRouter = Router()

boardRouter.get("/get_all_boards", getAllBoards),
boardRouter.get("/get_one_board/:id", getOneBoard)
boardRouter.post("/add_board", AddBoard)
boardRouter.put("/update_board/:id", updateBoard)
boardRouter.delete("/delete_board/:id", deleteBoard)
boardRouter.get("/boards/:id/statistics", statistics),



module.exports = boardRouter 