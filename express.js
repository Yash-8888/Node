import express from 'express'

const app = express()
const PORT = 3000

app.set('view engine', 'ejs')

app.get('/', (req, res) => {
    const userName = "yash salunke"
    res.render('index', { userName })
})

app.listen(PORT, () =>{
    console.log(`server is running on http://localhost:${PORT}`)
})  