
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

    static async create(req,res) {
        try {

    if (!req.body || !req.body.title || !req.body.content) {
        console.warn('Получены пустые данные:', req.body);
        return res.status(400).json({ message: "Заголовок и контент обязательны" });
    }

        const{title,content} = req.body

        const result = await Article.create(title,content)
         // Успешный ответ клиенту (статус 201 Created)
            res.status(201).json({ 
                message: "Статья создана", 
                data: result 
            });
            
        } catch (error) {
            console.error('Ошибка БД:', error)  // ← Лог для отладки
            res.status(500).json({ 
                error: error.message,
                message: "Ошибка сервера"
            })          
        }       
    }

    static async getOneArticle(req,res) {
        try {
            const {id} = req.params
            const result = await Article.getOneArticle(id)

            if (!result) {
                return res.status(404).json({ message: "Статья не найдена" });
            }

        res.json(result)

        } catch (error) {
            res.json({
                message: error.message
            })
        }
    }

static async deleteArticle(req, res) {
        try {
            const { id } = req.params;

            const result = await Article.deleteArticle(id);

            // Если affectedRows === 0, значит запись с таким ID не найдена
            if (result === 0) {
                return res.status(404).json({ message: "Статья не найдена" });
            }

            // Возвращаем успех
            res.json({ message: "Статья успешно удалена", id });

        } catch (error) {
            console.error('Ошибка при удалении:', error);
            res.status(500).json({ 
                message: "Ошибка сервера",
                error: error.message 
            });
        }
    }

}

module.exports = ArticleController

