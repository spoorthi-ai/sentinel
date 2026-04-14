const os = require('os-utils');

const getSystemMetrics = (callback) => {
    os.cpuUsage((v) => {
        const cpuValue = (v * 100).toFixed(2);
        const memValue = ((1 - os.freememPercentage()) * 100).toFixed(2);
        
        const metrics = {
            cpu: cpuValue,
            mem: memValue,
            time: new Date().toLocaleTimeString(),
            // Threshold Alert Logic
            isCritical: cpuValue > 90 || memValue > 90
        };
        callback(metrics);
    });
};

module.exports = { getSystemMetrics };