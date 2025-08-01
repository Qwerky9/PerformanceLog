const express = require('express');
const cors = require('cors');
const app = express();
const performanceRoutes = require('./routes/performance');

app.use(cors());
app.use(express.json());

app.use('/', performanceRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});