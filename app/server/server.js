const express = require('express')
const cors = require('cors')

const app = express()
const PORT = 5000

// Middlewares
app.use(express.json())
app.use(cors({
    origin:'http://localhost:3000'
}))



app.listen(PORT, () => {
    console.log(`Сервер слушает ${PORT} порт`)
    
})
