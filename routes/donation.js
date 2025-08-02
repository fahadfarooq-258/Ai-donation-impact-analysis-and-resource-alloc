const express = require('express');
const router = express.Router();
const { ensureAuth } = require('../middleware/auth');
const Donation = require('../models/Donation'); // ✅ add this line

// Show donation form (only if logged in)
router.get('/', ensureAuth, (req, res) => {
    res.render('donation', { user: req.user });
});

// Handle donation submission (also protected)
router.post('/add', ensureAuth, async (req, res) => {
    try {
        await Donation.create({
            donor: req.user._id,
            amount: req.body.amount,
            program: req.body.program
        });
        res.redirect('/dashboard');
    } catch (err) {
        console.error(err);
        res.status(500).send("Failed to donate");
    }
});

// ✅ AI-like analysis route (must be ABOVE module.exports)
router.get('/analyze', ensureAuth, async (req, res) => {
    try {
        const analysis = await Donation.aggregate([
            {
                $group: {
                    _id: "$program",
                    total: { $sum: "$amount" },
                    count: { $sum: 1 }
                }
            }
        ]);

        const result = analysis.map(a => {
            return {
                program: a._id,
                total: a.total,
                count: a.count,
                predictedSuccess: Math.min(0.6 + (a.total / 10000), 0.95), // fake AI logic
                recommendedAllocation: {
                    operations: 10,
                    program: 90
                }
            };
        });

        res.render('analyze', { analysis: result });

    } catch (err) {
        console.error(err);
        res.status(500).send("Error analyzing donations");
    }
});

module.exports = router; // ✅ KEEP THIS AT THE END
