const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const { initSocketHandler } = require('./socketHandler');
const redis = require('redis');
const client = redis.createClient(); // Connects to local Redis
const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "http://localhost:3000" }
});

initSocketHandler(io);
client.on('error', (err) => console.log('Redis Client Error', err));

async function startServer() {
    await client.connect();

    // Inside your socket interval:
    getSystemMetrics(async (metrics) => {
        // 1. Cache the latest metrics in Redis (High-speed access)
        await client.set('latest_metrics', JSON.stringify(metrics));
        
        // 2. Broadcast via Socket
        io.emit('telemetry_update', metrics);
    });
}

const PORT = 5000;
server.listen(PORT, () => console.log(`Sentinel Backend active on port ${PORT}`));