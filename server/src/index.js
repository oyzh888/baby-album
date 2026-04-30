const express = require('express');
const cors = require('cors');
const path = require('path');
const photosRouter = require('./routes/photos');

const app = express();
const PORT = process.env.PORT || 41011;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// API routes
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/photos', photosRouter);

// Serve frontend static files in production
const clientBuildPath = path.join(__dirname, '../../client/dist');
app.use(express.static(clientBuildPath));

// SPA fallback - serve index.html for all non-API routes
app.get('*', (req, res) => {
  res.sendFile(path.join(clientBuildPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🍼 Baby Album server running on http://localhost:${PORT}`);
});
