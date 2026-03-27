const express = require('express');
const axios = require('axios');
const Log = require('../models/Log');
const { evaluateRisk } = require('../utils/dlp');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// AI Engine URL (assuming locally on port 5000)
const AI_ENGINE_URL = process.env.AI_ENGINE_URL || 'http://localhost:5000/detect';

// POST /activity - Receive user activity
router.post('/activity', async (req, res) => {
    try {
        const { user, action, riskScore, role } = req.body;

        // 1. Send risk data to AI engine
        let aiResult = 'NORMAL';
        try {
            const aiResponse = await axios.post(AI_ENGINE_URL, { riskScore });
            aiResult = aiResponse.data.result;
        } catch (aiError) {
            console.error('Error connecting to AI Engine, defaulting to NORMAL');
        }

        // 2. DLP Logic
        const decision = evaluateRisk(riskScore);
        
        // 3. Save to MongoDB
        const newLog = new Log({
            user,
            role: role || 'Employee',
            action,
            riskScore,
            aiResult,
            decision
        });
        
        await newLog.save();

        res.status(201).json({ success: true, log: newLog });
    } catch (error) {
        console.error('Error in /activity:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// GET /logs - Fetch logs (Restricted to Admin and Analyst)
router.get('/logs', auth, authorize(['Admin', 'Analyst', 'MD']), async (req, res) => {
    try {
        const logs = await Log.find().sort({ timestamp: -1 }).limit(100);
        res.status(200).json({ success: true, logs });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;

module.exports = router;
