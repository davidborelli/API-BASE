import express from 'express'
import { json } from 'body-parser'
import { salesRouter } from './routes/sales'

const app = express()
app.use(json())

app.use('/sales', salesRouter)

const PORT = 3000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
