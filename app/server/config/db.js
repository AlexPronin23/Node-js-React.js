const db = require('mysql2')
// require('dotenv').config({path: '../.env'})

const pool = db.createPool({
    connectionLimit:5,
    host:"localhost",
    user:"root",
    password:"Alex23022005",
    database:"article"
}).promise()



 module.exports = pool