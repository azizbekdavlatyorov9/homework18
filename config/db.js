const {Pool} = require('pg')
require('dotenv').config()

const pool = new Pool({
  user:"postgres",
  host:'localhost',
  port:5432,
  database:process.env.DB_NAME,
  password:process.env.DB_PASSWORD
})

module.exports = pool