const redis = require('redis')

require('dotenv').config() //loads variable from dotenv file

// 1. Create the connection bridge using the URL from Upstash

const redisClient = redis.createClient({
    url: process.env.REDIS_URL
})

// 2. Add event listeners so we can see what's happening in the terminal

redisClient.on('connect', ()=>{
    console.log("Connected Successfully");   
})

redisClient.on('error', (error)=>{
    console.error("Internal Redis error", err);
})

module.exports = redisClient