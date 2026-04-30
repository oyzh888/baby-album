const express = require('express');
const cors = require('cors');
const photosRouter = require('./routes/photos');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/photos', photosRouter);

app.listen(PORT, () => {
  console.log(`Baby Album server running on :${PORT}`);
});
