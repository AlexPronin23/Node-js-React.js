const db = require('mysql2')
require('dotenv').config()

const pool = db.createPool({
    connectionLimit:5,
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_DATABASE
})

pool.query('SELECT * FROM article', (err,res) => {
    if(err) return err.message

    console.log(res);
    

})



 module.exports = pool.promise()