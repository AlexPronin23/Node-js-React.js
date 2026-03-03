const Article = require('../models/articleModel')

class ArticleController {
    static async getArticle(req, res) {
        try {     
            const data = await Article.getArticle()
            res.json(data)  // Отправляем массив
        } catch (error) {
            console.error('Ошибка БД:', error)  // ← Лог для отладки
            res.status(500).json({ 
                error: error.message,
                message: "Ошибка сервера"
            })
        }
    }
}

module.exports = ArticleController

