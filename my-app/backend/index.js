const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')

const app = express()
app.use(cors())
app.use(express.json())

const MONGO_URL = process.env.MONGO_URL || 'mongodb://mongo:27017/myapp'
const PORT = process.env.PORT || 3001

const noteSchema = new mongoose.Schema({
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
})

const Note = mongoose.model('Note', noteSchema)

const connectWithRetry = () => {
  mongoose.connect(MONGO_URL)
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => {
      console.error('MongoDB connection failed, retrying in 3s...', err.message)
      setTimeout(connectWithRetry, 3000)
    })
}
connectWithRetry()

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.get('/notes', async (_req, res) => {
  const notes = await Note.find({}).sort({ createdAt: -1 })
  res.json(notes)
})

app.post('/notes', async (req, res) => {
  if (!req.body.content) {
    return res.status(400).json({ error: 'content is required' })
  }
  const note = new Note({ content: req.body.content })
  const saved = await note.save()
  res.status(201).json(saved)
})

app.delete('/notes/:id', async (req, res) => {
  await Note.findByIdAndDelete(req.params.id)
  res.status(204).end()
})

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`)
})
