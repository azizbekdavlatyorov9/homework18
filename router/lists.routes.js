const {Router} = require("express")
const { getAllLists, getOneList, AddList, updateList, deleteList } = require("../controller/lists.controller")



const listRouter = Router()

listRouter.get("/get_all_lists", getAllLists),
listRouter.get("/get_one_list/:id", getOneList)
listRouter.post("/add_list", AddList)
listRouter.put("/update_list/:id", updateList)
listRouter.delete("/delete_list/:id", deleteList)


module.exports = listRouter 