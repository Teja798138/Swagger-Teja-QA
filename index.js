const express = require('express');
const jwt = require('jsonwebtoken');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const updateRoutes = require('./updateRoutes');
const os = require('os');

const app = express();
app.use(express.json());

const SECRET_KEY = 'my_secret_key_123';
const PORT = 3000;
const HOST = '0.0.0.0';

// Get local IP address
function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

// ─── Swagger config ───────────────────────────────────────────────
const localIP = getLocalIP();
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'My First API',
      version: '1.0.0',
      description: 'API with Bearer token authentication',
    },
    servers: [
      { url: `http://localhost:${PORT}`, description: 'Local machine' },
      { url: `http://${localIP}:${PORT}`, description: 'Network access' },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  apis: ['./index.js', './updateRoutes.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ─── Auth middleware ───────────────────────────────────────────────
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
}

// ─── Mount PUT & PATCH routes ──────────────────────────────────────
app.use(updateRoutes);

// ─── POST /login ───────────────────────────────────────────────────
/**
 * @swagger
 * /login:
 *   post:
 *     summary: Login to get a JWT token
 *     description: Use username "admin" and password "1234" to get a token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: admin
 *               password:
 *                 type: string
 *                 example: "1234"
 *     responses:
 *       200:
 *         description: Login successful, returns JWT token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *       401:
 *         description: Invalid credentials
 */
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === 'admin' && password === '1234') {
    const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '1h' });
    res.json({ token });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

// ─── GET /users ────────────────────────────────────────────────────
/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users
 *     description: Returns a list of all users
 *     responses:
 *       200:
 *         description: List of users
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   name:
 *                     type: string
 */
app.get('/users', (req, res) => {
  res.json({
    message: 'All users',
    users: [
      { id: 1, name: 'Teja' },
      { id: 2, name: 'Nagaraju' },
      { id: 3, name: 'Nageswari' },
      { id: 4, name: 'Charan' },
      { id: 5, name: 'KRISHNA' },
      { id: 6, name: 'Divya' },
      { id: 7, name: 'Sravani' },
      { id: 8, name: 'Shraya' },
      { id: 9, name: 'Surendra' },
      { id: 10, name: 'Sai' },
      { id: 11, name: 'Mahesh' },
      { id: 12, name: 'Nikhil' },
      { id: 13, name: 'Sumanth' },
    ],
  });
});

// ─── Server startup ────────────────────────────────────────────────
app.listen(PORT, HOST, () => {
  const localIP = getLocalIP();
  console.log(`\n${'='.repeat(70)}`);
  console.log(`🚀 SERVER RUNNING - PUBLIC & CONSISTENT ACCESS`);
  console.log(`${'='.repeat(70)}`);
  console.log(`\n📍 LOCAL ACCESS (Localhost):`);
  console.log(`   Main API:       http://localhost:${PORT}`);
  console.log(`   Swagger UI:     http://localhost:${PORT}/api-docs`);
  console.log(`\n📍 NETWORK ACCESS (Public/Other Devices):`);
  console.log(`   Main API:       http://${localIP}:${PORT}`);
  console.log(`   Swagger UI:     http://${localIP}:${PORT}/api-docs`);
  console.log(`\n📡 API ENDPOINTS:`);
  console.log(`   Login:          POST   http://${localIP}:${PORT}/login`);
  console.log(`   Get Users:      GET    http://${localIP}:${PORT}/users`);
  console.log(`   Update User:    PUT    http://${localIP}:${PORT}/users/:id`);
  console.log(`   Patch User:     PATCH  http://${localIP}:${PORT}/users/:id`);
  console.log(`\n${'='.repeat(70)}`);
  console.log(`🔐 Authentication:`);
  console.log(`   Secret Key:     ${SECRET_KEY}`);
  console.log(`   Credentials:    admin / 1234`);
  console.log(`\n📋 Server Configuration:`);
  console.log(`   Host:           ${HOST} (all interfaces)`);
  console.log(`   Port:           ${PORT}`);
  console.log(`   Local IP:       ${localIP}`);
  console.log(`\n💡 To use PM2 for consistent running:`);
  console.log(`   npm install -g pm2`);
  console.log(`   pm2 start index.js --name "swagger-api"`);
  console.log(`   pm2 save`);
  console.log(`   pm2 startup`);
  console.log(`${'='.repeat(70)}\n`);
});