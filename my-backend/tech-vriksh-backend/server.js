const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Route for Contact Form
app.post('/api/contact', (req, res) => {
    console.log("📩 New Contact Form:", req.body);
    res.status(200).json({ message: "Contact received" });
});

// Route for Sponsor Form
app.post('/api/sponsor', (req, res) => {
    console.log("🤝 New Sponsor Inquiry:", req.body);
    res.status(200).json({ message: "Sponsor info received" });
});

// Route for Newsletter
app.post('/api/newsletter', (req, res) => {
    console.log("📧 New Newsletter Subscriber:", req.body.email);
    res.status(200).json({ message: "Subscribed" });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
});