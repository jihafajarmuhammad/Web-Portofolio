const express = require('express');
const cors = require('cors');
const path = require('path'); // NEW: Import path module
const app = express();

const myProjects = require('./data'); 

app.use(cors());
app.use(express.json());

// 1. API ROUTES (The Data)
app.get('/api/projects', (req, res) => {
    res.json(myProjects);
});

// 2. SERVE STATIC FILES (The "Fused" Frontend)
// Tell Node to serve the files from the React build folder
app.use(express.static(path.join(__dirname, '../client/dist')));

// 3. CATCH-ALL ROUTE
// If a request comes in that isn't an API call, send them the React app
app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

const PORT = 3001; 
app.listen(PORT, () => {
    console.log(`✅ FUSED SERVER running on http://localhost:${PORT}`);
});