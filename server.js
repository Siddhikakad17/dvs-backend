const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const productRoutes = require('./routes/productRoutes');
const aboutRoutes = require('./routes/aboutRoutes');
const achievementRoutes = require('./routes/achievementRoutes');
const contactRoutes = require('./routes/contactRoutes');
const leadershipRoutes = require('./routes/leadershipRoutes');
const manufacturingRoutes = require('./routes/manufacturingCapabilityRoutes');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// API routes
app.use('/api/products', productRoutes);
app.use('/api/about', aboutRoutes);
app.use('/api/achievements', achievementRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/leadership', leadershipRoutes);
app.use('/api/manufacturing', manufacturingRoutes);

app.get('/', (req, res) => {
  res.send('🚀 D.V.S. Backend API is Running...');
});

app.listen(5000, () => console.log('✅ Server running on port 5000'));
