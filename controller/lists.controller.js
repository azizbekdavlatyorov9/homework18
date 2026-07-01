const pool = require("../config/db")

const getAllLists = async(req, res) => {
  const lists = await pool.query(`select * from datas returning *`)
}

const AddList = async(req, res) => {
  
}

const getOneList = async(req, res) => {
  
}

const updateList = async(req, res) => {
  
}                           

const deleteList = async(req, res) => {
  
}

module.exports = {
  getAllLists,
  AddList,
  getOneList,
  updateList,
  deleteList
}