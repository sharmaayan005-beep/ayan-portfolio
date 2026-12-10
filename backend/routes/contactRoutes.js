
const express = require('express');
const router = express.Router();

const db = require('../config/db');
const { sendContactEmail } = require('../config/mailer');

const allowedProjectTypes = [
    'Web Development',
    'Frontend Development',
    'Backend Development',
    'Full Stack Development',
    'Database Design',
    'Other'
];

const allowedBudgets = [
    'Below ₹5,000',
    '₹5,000 - ₹10,000',
    '₹10,000 - ₹25,000',
    'Above ₹25,000',
    'Not decided'
];

// POST - Submit Contact Form

router.post('/', async (req, res) => {

    try {

        const {
            name,
            email,
            projectType,
            budget,
            message
        } = req.body;

        // Basic validation

        if (
            typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof projectType !== 'string' ||
            typeof message !== 'string' ||
            typeof budget !== 'string'
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please provide valid form information.'
            });
        }

        const cleanName = name.trim();
        const cleanEmail = email.trim().toLowerCase();
        const cleanMessage = message.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            cleanName.length < 2 ||
            cleanName.length > 100
        ) {
            return res.status(400).json({
                success: false,
                message: 'Name must contain 2–100 characters.'
            });
        }

        if (
            cleanEmail.length > 254 ||
            !emailPattern.test(cleanEmail)
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please enter a valid email address.'
            });
        }

        if (!allowedProjectTypes.includes(projectType)) {
            return res.status(400).json({
                success: false,
                message: 'Please select a valid project type.'
            });
        }

        if (
            budget !== '' &&
            !allowedBudgets.includes(budget)
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please select a valid budget.'
            });
        }

        if (
            cleanMessage.length < 10 ||
            cleanMessage.length > 3000
        ) {
            return res.status(400).json({
                success: false,
                message: 'Message must contain 10–3000 characters.'
            });
        }

        // Insert data into MySQL

        const sql = `
            INSERT INTO contact_messages
            (name, email, project_type, budget, message)
            VALUES (?, ?, ?, ?, ?)
        `;

        const [result] = await db.execute(sql, [
            cleanName,
            cleanEmail,
            projectType,
            budget || null,
            cleanMessage
        ]);

        try {
            await sendContactEmail({
                name: cleanName,
                email: cleanEmail,
                projectType,
                budget,
                message: cleanMessage
            });
        } catch (mailError) {
            console.error('Contact email notification failed:', mailError.message);
        }

        return res.status(201).json({
            success: true,
            message: 'Your message has been submitted successfully!',
            contactId: result.insertId
        });

    } catch (error) {

        console.error('Contact API Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Server error. Please try again later.'
        });

    }

});

module.exports = router;
