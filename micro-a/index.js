const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3000;

// URL untuk service-b. Nama 'service-b-svc' akan kita definisikan di Kubernetes.
const SERVICE_B_URL = 'http://service-b-svc/data';

app.get('/', async (req, res) => {
    try {
        // Panggil microservice-b
        const response = await axios.get(SERVICE_B_URL);
        res.send(`Hello from Service A! Data from Service B: ${JSON.stringify(response.data)}`);
    } catch (error) {
        res.status(500).send(`Error calling Service B: ${error.message}`);
    }
});

app.listen(PORT, () => {
    console.log(`Service A listening on port ${PORT}`);
});