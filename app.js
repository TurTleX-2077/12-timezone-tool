const express = require('express');
const app = express();
app.use(express.json());

app.get('/time/current', (req, res) => {
    res.json({ time: new Date().toISOString() });
});

app.post('/time/convert', (req, res) => {
    res.json({ message: 'Time conversion logic here' });
});

app.get('/time/zones', (req, res) => {
    res.json(['UTC', 'EST', 'PST']);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
