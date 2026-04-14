const { getSystemMetrics } = require('./systemService');
const { checkExternalServer } = require('./probeService');

// Define the "Target Registry" - Add any global websites here
const TARGET_URLS = [
    'https://www.google.com',
    'https://www.amazon.in',
    'https://www.github.com',
    'https://www.tedxiitguwahati.com',
    'https://www.iitg.ac.in'
];

const initSocketHandler = (io) => {
    io.on('connection', (socket) => {
        console.log('Sentinel Linked to Global Probe Engine');

        // Global Probe Interval
        const probeInterval = setInterval(async () => {
            // Promise.all handles "Concurrency" - it checks all sites at once
            // instead of one after another, which is much faster.
            const results = await Promise.all(
                TARGET_URLS.map(url => checkExternalServer(url))
            );
            
            socket.emit('external_metrics', results);
        }, 5000);

        // Local Hardware Interval
        const localInterval = setInterval(() => {
            getSystemMetrics((metrics) => {
                socket.emit('telemetry_update', metrics);
            });
        }, 1000);

        socket.on('disconnect', () => {
            clearInterval(probeInterval);
            clearInterval(localInterval);
        });
    });
};

module.exports = { initSocketHandler };