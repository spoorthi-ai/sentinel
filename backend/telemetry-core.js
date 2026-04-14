const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const os = require('os-utils');

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "http://localhost:3000" }
});

io.on('connection', (socket) => {
    console.log('Client connected to Telemetry Stream:', socket.id);
    
    const interval = setInterval(() => {
        os.cpuUsage((v) => {
            socket.emit('tick', {
                cpu: (v * 100).toFixed(2),
                mem: ((1 - os.freememPercentage()) * 100).toFixed(2),
                time: new Date().toLocaleTimeString()
            });
        });
    }, 1000);

    socket.on('disconnect', () => {
        clearInterval(interval);
        console.log('Client disconnected');
    });
});

server.listen(5000, () => console.log('Telemetry Core running on port 5000'));