const express = require('express');

const createUserRoutes = (container) => {
  const router = express.Router();
  const userController = container.resolve('userController');
  const authMiddleware = container.resolve('authMiddleware');

  router.post('/register', (req, res) => userController.register(req, res));
  router.post('/login', (req, res) => userController.login(req, res));
  router.get('/profile', authMiddleware, (req, res) => userController.getProfile(req, res));
  router.get('/', authMiddleware, (req, res) => userController.getUsers(req, res));

  return router;
};

module.exports = createUserRoutes;