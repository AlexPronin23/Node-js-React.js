const ArticleController = require('../controllers/articleController')

const express = require('express')
const router = express.Router()

router.get('/', ArticleController.getArticle)
router.post('/', ArticleController.create)
router.get('/:id', ArticleController.getOneArticle)
router.delete('/:id', ArticleController.deleteArticle)

module.exports = router