require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const aiRoutes = require('./ai-tryon/ai.routes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('Database Connected'))
.catch((err) => console.error('DB Error:', err));

app.use('/api/ai-tryon', aiRoutes);
app.use('/assets', express.static(path.join(__dirname, 'assets')));

app.get('/', (req, res) => res.send('System Live, Doctor.'));

app.listen(PORT, () => console.log('Server running on ' + PORT));