const axios = require('axios');

const checkExternalServer = async (url) => {
    const start = Date.now();
    try {
        const response = await axios.get(url, { timeout: 5000 });
        const latency = Date.now() - start;
        return {
            url,
            status: 'Online',
            latency: `${latency}ms`,
            code: response.status
        };
    } catch (error) {
        return {
            url,
            status: 'Offline',
            latency: 'N/A',
            code: error.response ? error.response.status : 'ERR'
        };
    }
};

module.exports = { checkExternalServer };