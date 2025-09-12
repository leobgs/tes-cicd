const express = require('express');
const app = express();
const PORT = 3001;

app.get('/data', (req, res) => {
    res.json({ message: 'This is some data from Service B', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(`Service B listening on port ${PORT}`);
});