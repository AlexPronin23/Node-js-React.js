const pool = require('../config/db')

class Article {
    static async getArticle() {
        const[rows] = await pool.query('SELECT * FROM article')
        return rows // вернет массив обьектов [{}]
    }

    static async create(title,content) {

        const [rows] = await pool.query('INSERT INTO article (title,content) VALUES(?,?)', [title,content])
       return { id: rows.insertId, title, content };     
    }

    static async getOneArticle(id) {
        const [rows] = await pool.query('SELECT * FROM article WHERE id = ?', [id])
        return rows[0] // нужен только конкретный обьект будет {}
    }

    static async deleteArticle(id) {
        const [rows] = await pool.query('DELETE FROM article WHERE id = ?', [id])
        return rows.affectedRows
    }
}

module.exports = Article 