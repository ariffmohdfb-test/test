const express = require('express');
const cors = require('cors'); 
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to read JSON and allow external phone connections
app.use(express.json());
app.use(cors()); 

// ==========================================
// THE DATABASE (In-Memory Array)
// ==========================================
let confessions = [
    { id: 1, alias: "System", secretText: "Welcome to the MILA Anonymous Confession Board!" }
];

// ==========================================
// LAB TEST INSTRUCTIONS:
// Write your GET and POST endpoints below!
// The endpoints must be named exactly: /api/confessions
// ==========================================

// Task 1: Write the GET route here
app.get('/api/confessions', (req, res) => {
    res.json(confessions);
});

// Task 2: Write the POST route here
app.post('/api/confessions', (req, res) => {
    const { alias, secretText } = req.body;

    if (!alias || !secretText) {
        return res.status(400).json({ error: "Required: Alias and Secret Text" });
    }
    
    confessions.push({
        id: Date.now(),
        alias: alias,
        secretText: secretText
    });

    res.status(201).json({ message: "Confession Posted Successfully" });
});

// ==========================================

app.listen(PORT, () => {
    console.log(`API Server is running on port ${PORT}`);
});