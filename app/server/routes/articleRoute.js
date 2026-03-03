const ArticleController = require('../controllers/articleController')

const express = require('express')
const router = express.Router()

router.get('/', ArticleController.getArticle)

module.exports = router