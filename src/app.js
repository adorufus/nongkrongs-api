const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const Container = require('./container');
const Database = require('./config/database');
const config = require('./config');

// Models
const User = require('./models/User');
const Post = require('./models/Post')

// Repositories
const UserRepository = require('./repo/UserRepository');
const PostRepository = require('./repo/PostRepository')

// Services
const UserService = require('./services/UserService');
const PostService = require('./services/PostService')

// Controllers
const UserController = require('./controllers/UserController');
const PostController = require('./controllers/PostController')

// Middleware
const authMiddleware = require('./middlewares/auth');

// Routes
const createUserRoutes = require('./routes/userRoutes');
const createPostRoutes = require('./routes/PostRoutes')

class App {
  constructor() {
    this.app = express();
    this.container = new Container();
    this.setupContainer();
    this.setupMiddleware();
    this.setupRoutes();
    this.setupErrorHandling();
  }

  setupContainer() {
    // Register config
    this.container.register('config', () => config, { singleton: true });

    // Register database
    this.container.register('database', (config) => new Database(config), {
      dependencies: ['config'],
      singleton: true
    });

    // Register models
    this.container.register('User', () => User, { singleton: true });
    this.container.register('Post', () => Post, { singleton: true })

    // Register repositories
    this.container.register('userRepository', (User) => new UserRepository(User), {
      dependencies: ['User'],
      singleton: true
    });
    this.container.register('postRepository', (Post) => new PostRepository(Post), {
      dependencies: ['Post'],
      singleton: true
    })

    // Register services
    this.container.register('userService', (userRepository, config) =>
      new UserService(userRepository, config), {
      dependencies: ['userRepository', 'config'],
      singleton: true
    });
    this.container.register('postService', (postRepository, config) => new PostService(postRepository, config), {
      dependencies: ['postRepository', 'config'],
      singleton: true
    })

    // Register controllers
    this.container.register('userController', (userService) =>
      new UserController(userService), {
      dependencies: ['userService'],
      singleton: true
    });
    this.container.register('postController', (postService) =>
      new PostController(postService), {
      dependencies: ['postService'],
      singleton: true
    });

    // Register middleware
    this.container.register('authMiddleware', (config) => authMiddleware(config), {
      dependencies: ['config'],
      singleton: true
    });
  }

  setupMiddleware() {
    this.app.use(helmet());
    this.app.use(cors());
    this.app.use(morgan('combined'));
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
  }

  setupRoutes() {
    this.app.get('/', (req, res) => {
      res.json({ message: 'API is running!' });
    });

    this.app.use('/api/users', createUserRoutes(this.container));
    this.app.use('/api/post', createPostRoutes(this.container))
  }

  setupErrorHandling() {
    this.app.use((err, req, res, next) => {
      console.error(err.stack);
      res.status(500).json({ error: 'Something went wrong!' });
    });

    this.app.use((req, res) => {
      res.status(404).json({ error: 'Route not found' });
    });
  }

  async start() {
    try {
      const database = this.container.resolve('database');
      await database.connect();

      const port = this.container.resolve('config').port;
      this.app.listen(port, () => {
        console.log(`Server running on port ${port}`);
      });
    } catch (error) {
      console.error('Failed to start server:', error);
      process.exit(1);
    }
  }
}

// Start the application
if (require.main === module) {
  const app = new App();
  app.start();
}

module.exports = App;