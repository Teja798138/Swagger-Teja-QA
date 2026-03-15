const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

const SECRET_KEY = 'my_secret_key_123';

// ─── Auth middleware (local to this router) ───────────────────────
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

// In-memory users list (shared state simulation)
let users = [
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
];

// ─── PUT /users/:id ────────────────────────────────────────────────
/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Replace a user (full update)
 *     description: Fully replaces a user's data by ID. Requires Bearer token.
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The user ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: UpdatedName
 *     responses:
 *       200:
 *         description: User fully updated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 user:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                     name:
 *                       type: string
 *       400:
 *         description: Name is required
 *       404:
 *         description: User not found
 *       401:
 *         description: No token provided
 *       403:
 *         description: Invalid or expired token
 */
router.put('/users/:id', authenticateToken, (req, res) => {
  const id = parseInt(req.params.id);
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: 'Name is required for a full update (PUT)' });
  }

  const userIndex = users.findIndex((u) => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ message: `User with id ${id} not found` });
  }

  // Full replacement — only id is preserved, all other fields come from body
  users[userIndex] = { id, name };

  res.json({
    message: 'User fully updated (PUT)',
    user: users[userIndex],
  });
});

// ─── PATCH /users/:id ──────────────────────────────────────────────
/**
 * @swagger
 * /users/{id}:
 *   patch:
 *     summary: Partially update a user
 *     description: Updates only the provided fields of a user by ID. Requires Bearer token.
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The user ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: PatchedName
 *     responses:
 *       200:
 *         description: User partially updated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 user:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                     name:
 *                       type: string
 *       400:
 *         description: No fields provided to update
 *       404:
 *         description: User not found
 *       401:
 *         description: No token provided
 *       403:
 *         description: Invalid or expired token
 */
router.patch('/users/:id', authenticateToken, (req, res) => {
  const id = parseInt(req.params.id);
  const updates = req.body;

  if (!updates || Object.keys(updates).length === 0) {
    return res.status(400).json({ message: 'At least one field is required for a partial update (PATCH)' });
  }

  const userIndex = users.findIndex((u) => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ message: `User with id ${id} not found` });
  }

  // Partial update — merge only provided fields
  users[userIndex] = { ...users[userIndex], ...updates, id }; // id is always preserved

  res.json({
    message: 'User partially updated (PATCH)',
    user: users[userIndex],
  });
});

module.exports = router;
