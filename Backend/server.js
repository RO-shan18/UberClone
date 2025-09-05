import express from 'express'
import dotenv from 'dotenv'

dotenv.config()

const app = express()

// middleware
app.use(express.json())

// simple health route
app.use('/', (req, res) => {
  res.send("Hello World!!!")
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`Server listening to the Port no: `, PORT)
})
