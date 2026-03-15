# My Swagger API - Public & Persistent Server

A Express.js REST API with JWT authentication and Swagger documentation, configured for public network access and persistent running.

## Features

- ✅ RESTful API with Express.js
- 🔐 JWT Bearer token authentication
- 📚 Swagger/OpenAPI documentation
- 🌐 Public network access (0.0.0.0)
- ⚡ Persistent process management with PM2
- 📊 User CRUD operations (GET, POST, PUT, PATCH)

## Server Access

### Local Access (Same Machine)
- **Main API:** `http://localhost:3000`
- **Swagger UI:** `http://localhost:3000/api-docs`

### Network Access (Other Devices)
Replace `172.19.96.1` with your actual machine IP address:
- **Main API:** `http://172.19.96.1:3000`
- **Swagger UI:** `http://172.19.96.1:3000/api-docs`

## Quick Start

### 1. Installation
```bash
npm install
```

### 2. Run the Server
```bash
npm start
```

The server will display all available endpoints with localhost values when started.

## API Documentation

All endpoints are fully documented in Swagger UI at `/api-docs`

### Authentication

Endpoints requiring authentication use Bearer tokens:

```bash
Authorization: Bearer <your_jwt_token>
```

**Test Credentials:**
- Username: `admin`
- Password: `1234`

### Endpoints

#### Login (Get JWT Token)
```bash
POST /login
Content-Type: application/json

{
  "username": "admin",
  "password": "1234"
}
```

#### Get All Users
```bash
GET /users
```

#### Update User (Full Replacement - PUT)
```bash
PUT /users/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Name"
}
```

#### Partially Update User (PATCH)
```bash
PATCH /users/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Patched Name"
}
```

## Persistent Running with PM2

### Setup PM2 for Auto-Start on System Reboot

```bash
# Install PM2 globally (if not already installed)
npm install -g pm2

# Start the server with PM2
pm2 start index.js --name "swagger-api"

# Save PM2 configuration
pm2 save

# Create startup script (admin/root access required)
pm2 startup

# Verify the server is running
pm2 list
```

### PM2 Commands

```bash
# Start
npm run pm2:start

# Stop
npm run pm2:stop

# Restart
npm run pm2:restart

# Delete from PM2
npm run pm2:delete

# View logs
npm run pm2:logs

# Full setup with auto-restart
npm run pm2:setup
```

## Configuration

### Environment Variables
- `PORT`: 3000 (default)
- `SECRET_KEY`: my_secret_key_123
- `HOST`: 0.0.0.0 (listen on all interfaces)

### Files

- `index.js` - Main server file
- `updateRoutes.js` - PUT/PATCH route handlers
- `ecosystem.config.js` - PM2 configuration
- `package.json` - Dependencies and scripts

## Security Notes

⚠️ **Important:**
- Change `SECRET_KEY` in production
- Use environment variables for sensitive data
- Add rate limiting for production
- Implement HTTPS/SSL for public deployments
- Use proper database instead of in-memory storage

## Troubleshooting

### Server won't start
```bash
# Check if port 3000 is already in use
netstat -ano | findstr :3000
```

### Get Local IP Address
```bash
# Windows
ipconfig

# Linux/Mac
ifconfig
```

### View PM2 Logs
```bash
pm2 logs swagger-api
pm2 logs swagger-api --err
```

## Testing

### Using cURL
```bash
# Login
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"1234"}'

# Get Users
curl http://localhost:3000/users

# Update User (with token)
curl -X PUT http://localhost:3000/users/1 \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"New Name"}'
```

### Using Swagger UI
1. Navigate to `http://localhost:3000/api-docs`
2. Click "Authorize" button
3. Enter: `Bearer <your_token>`
4. Try out the endpoints

## Project Structure

```
my-swagger-api/
├── index.js                 # Main Express app
├── updateRoutes.js          # Route handlers
├── ecosystem.config.js      # PM2 config
├── package.json             # Dependencies
├── package-lock.json        # Dependency lock
├── .gitignore              # Git ignore file
└── logs/                   # PM2 logs (created on startup)
    ├── err.log
    └── out.log
```

## Dependencies

- **express** ^5.2.1 - Web framework
- **jsonwebtoken** ^9.0.3 - JWT authentication
- **swagger-jsdoc** ^6.2.8 - Swagger/OpenAPI generator
- **swagger-ui-express** ^5.0.1 - Swagger UI middleware

## License

ISC

## Support

For issues or questions, check:
1. PM2 logs: `pm2 logs swagger-api`
2. Swagger documentation: `http://localhost:3000/api-docs`
3. Ensure correct IP address is used for network access
