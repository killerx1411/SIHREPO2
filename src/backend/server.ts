import express from 'express';
import cors from 'cors';
import apiRoutes from './routes/api';
const app = express();
const PORT = process.env.PORT || 5000;
// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({
  extended: true
}));
// Routes
app.use('/api', apiRoutes);
// Health check route
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'HealthConnect API is running'
  });
});
// Start server
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}
export default app;