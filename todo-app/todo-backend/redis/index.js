const redis = require('redis')
const { REDIS_URL } = require('../util/config')

let set
let get

if (!REDIS_URL) {
  const redisIsDisabled = () => {
    console.log('No REDIS_URL set, Redis is disabled')
    return null
  }
  set = redisIsDisabled
  get = redisIsDisabled
} else {
  const client = redis.createClient({
    url: REDIS_URL
  })

  client.on('error', (err) => console.log('Redis Client Error', err))

  const connectRedis = () => {
    if (client.isOpen) return
    client.connect()
      .then(() => console.log('Connected to Redis'))
      .catch((err) => {
        console.error('Redis connection failed, retrying in 2s...', err.message)
        setTimeout(connectRedis, 2000)
      })
  }

  connectRedis()

  get = (...args) => client.get(...args)
  set = (...args) => client.set(...args)
}

module.exports = {
  get,
  set,
}
