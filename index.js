// index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const authenticateToken = require('./middleware/auth');
const { swaggerUi, swaggerSpec } = require('./swagger');
const userRoutes = require('./routes/user');

const app = express();
app.use(cors());
app.use(express.json());

// swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// public routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// protected example
/**
 * @swagger
 * /api/protected:
 *   get:
 *     summary: Protected route example
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 *       401:
 *         description: Unauthorized
 */
app.get('/api/protected', authenticateToken, (req, res) => {
  res.json({ message: 'This is protected data', user: req.user });
});

app.get('/', (req, res) => res.send('Hello — Auth API is running'));

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log(`📄 Swagger docs at http://localhost:${PORT}/api-docs`);
});
