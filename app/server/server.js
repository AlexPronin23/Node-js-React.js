const express = require('express')
const cors = require('cors')

const app = express()
const PORT = 5000

const ArticleRouter = require('./routes/articleRoute')

// Middlewares
app.use(express.json())
app.use(cors({
    origin:'http://localhost:5173'
}))

app.use('/api/blog', ArticleRouter)
app.use('/api/createArticle',ArticleRouter)

app.listen(PORT, () => {
    console.log(`Сервер слушает ${PORT} порт`)
    
})
