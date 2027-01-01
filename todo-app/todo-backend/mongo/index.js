const mongoose = require('mongoose')
const Todo = require('./models/Todo')
const { MONGO_URL } = require('../util/config')

const connectWithRetry = () => {
  mongoose.connect(MONGO_URL)
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => {
      console.error('MongoDB connection failed, retrying in 2s...', err.message)
      setTimeout(connectWithRetry, 2000)
    })
}

if (MONGO_URL && !mongoose.connection.readyState) {
  connectWithRetry()
}

module.exports = {
  Todo
}
