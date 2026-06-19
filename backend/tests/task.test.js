const request = require('supertest');
const app = require('../server');
const sequelize = require('../config/database');
const User = require('../models/user');
const Task = require('../models/task');

// Set NODE_ENV to test explicitly (done in code just in case)
process.env.NODE_ENV = 'test';

beforeAll(async () => {
  // Sync the database using force: true to clear tables
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  // Close database connection
  await sequelize.close();
});

describe('Full Stack Assessment API Tests', () => {
  let userToken;
  let userId;
  let taskId;
  const testUsername = 'testuser_' + Date.now();
  const testPassword = 'Password123';

  // 1. Auth Endpoint Tests
  describe('Authentication APIs', () => {
    it('should register a new user successfully', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          username: testUsername,
          password: testPassword
        });

      expect(res.statusCode).toEqual(201);
      expect(res.body).toHaveProperty('token');
      expect(res.body.username).toEqual(testUsername);
      userId = res.body.id;
    });

    it('should fail registration if username already exists', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          username: testUsername,
          password: testPassword
        });

      expect(res.statusCode).toEqual(400);
      expect(res.body.message).toContain('Username is already taken');
    });

    it('should authenticate user and return JWT token', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          username: testUsername,
          password: testPassword
        });

      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('token');
      userToken = res.body.token;
    });

    it('should reject login with wrong password', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          username: testUsername,
          password: 'WrongPassword'
        });

      expect(res.statusCode).toEqual(401);
    });
  });

  // 2. Protected Routes Authorization Checks
  describe('Route Protection', () => {
    it('should reject task creation request when token is missing', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .send({
          title: 'Unauthenticated Task',
          description: 'A description that is at least twenty characters long.'
        });

      expect(res.statusCode).toEqual(401);
      expect(res.body.message).toContain('no token provided');
    });

    it('should reject tasks list request with invalid token', async () => {
      const res = await request(app)
        .get('/api/tasks')
        .set('Authorization', 'Bearer invalid_token_here');

      expect(res.statusCode).toEqual(401);
      expect(res.body.message).toContain('token failed');
    });
  });

  // 3. Task Management Endpoint Tests
  describe('Task CRUD APIs', () => {
    it('should create a task successfully with valid parameters', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          title: 'Design UI layout',
          description: 'Create glassmorphic card designs for dashboard statistics.',
          status: 'Pending'
        });

      expect(res.statusCode).toEqual(201);
      expect(res.body.title).toEqual('Design UI layout');
      expect(res.body.status).toEqual('Pending');
      taskId = res.body.id;
    });

    it('should fail task creation if description is less than 20 characters', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          title: 'Design UI layout',
          description: 'Short desc'
        });

      expect(res.statusCode).toEqual(400);
      expect(res.body.message).toContain('Description must be at least 20 characters long');
    });

    it('should fail task creation if title is empty', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          title: '',
          description: 'A description that is long enough but title is empty.'
        });

      expect(res.statusCode).toEqual(400);
    });

    it('should retrieve list of tasks for the user', async () => {
      const res = await request(app)
        .get('/api/tasks')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('tasks');
      expect(res.body.tasks.length).toBeGreaterThanOrEqual(1);
    });

    it('should retrieve dashboard stats correctly', async () => {
      const res = await request(app)
        .get('/api/tasks/stats')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toEqual(200);
      expect(res.body.total).toEqual(1);
      expect(res.body.pending).toEqual(1);
      expect(res.body.completed).toEqual(0);
    });

    it('should update task details and status', async () => {
      const res = await request(app)
        .put(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          status: 'Completed',
          title: 'Updated UI Design Layout'
        });

      expect(res.statusCode).toEqual(200);
      expect(res.body.status).toEqual('Completed');
      expect(res.body.title).toEqual('Updated UI Design Layout');
    });

    it('should delete a task', async () => {
      const deleteRes = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(deleteRes.statusCode).toEqual(200);
      expect(deleteRes.body.message).toContain('deleted successfully');

      // Verify task no longer exists
      const fetchRes = await request(app)
        .get('/api/tasks')
        .set('Authorization', `Bearer ${userToken}`);
      
      const found = fetchRes.body.tasks.find(t => t.id === taskId);
      expect(found).toBeUndefined();
    });
  });
});
