const pool = require('../config/db')

class Article {
    static async getArticle() {
        const[rows] = await pool.query('SELECT * FROM article')
        return rows 
    }
}

module.exports = Article 