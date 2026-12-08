
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const contactRoutes = require('./routes/contactRoutes');

const app = express();

const PORT = process.env.PORT || 5000;

// Security middleware

app.use(helmet());

app.use(cors({
    origin: process.env.FRONTEND_URL,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type']
}));

app.use(express.json({
    limit: '10kb'
}));

// Contact form rate limiting

const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many requests. Please try again later.'
    }
});

// Home route

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'AyanDev Portfolio API is running!'
    });
});

// Contact route

app.use('/api/contact', contactLimiter, contactRoutes);

// Start server

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
