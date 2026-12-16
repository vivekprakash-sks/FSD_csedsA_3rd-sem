const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

// Middleware
app.use((req, res, next) => {
    console.log("Request URL:", req.url);
    console.log("Request Method:", req.method);
    next();
});

// Home route
app.get("/", (req, res) => {
    fs.readFile("./views/home.html", "utf8", (err, data) => {
        if (err) {
            return res.status(500).send("Error loading Home Page");
        }
        res.send(data);
    });
});

// About route
app.get("/about", (req, res) => {
    fs.readFile("./views/about.html", "utf8", (err, data) => {
        if (err) {
            return res.status(500).send("Error loading About Page");
        }
        res.send(data);
    });
});

// Contact route
app.get("/contact", (req, res) => {
    fs.readFile("./views/contact.html", "utf8", (err, data) => {
        if (err) {
            return res.status(500).send("Error loading Contact Page");
        }
        res.send(data);
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});