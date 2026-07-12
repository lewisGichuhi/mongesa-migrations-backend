const express = require('express');
const router = express.Router();

router.post('/initialize', (req, res) => {
    res.json({ 
        success: true, 
        message: 'Payment endpoint is working!' 
    });
});

module.exports = router;