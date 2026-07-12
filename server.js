require('dotenv').config();
const express = require('express');
const cors = require('cors');
const paymentRoutes = require('./routes/payment');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/payment', paymentRoutes);

app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'Mongesa Migrations API is running',
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log('✅ Server running on http://localhost:' + PORT);
    console.log('📡 Health check: http://localhost:' + PORT + '/api/health');
});