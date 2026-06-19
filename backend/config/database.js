const { Sequelize } = require('sequelize');
const path = require('path');
require('dotenv').config();

let sequelize;

// Check if a database connection URL is provided (e.g., from a hosted database)
const dbUrl = process.env.DATABASE_URL || process.env.MYSQL_URL;

if (process.env.NODE_ENV === 'test') {
  // Use in-memory SQLite for testing to avoid side effects
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: ':memory:',
    logging: false
  });
} else if (dbUrl) {
  // Connection string support (e.g., mysql://user:pass@host:port/db)
  const isPostgres = dbUrl.startsWith('postgres');
  sequelize = new Sequelize(dbUrl, {
    dialect: isPostgres ? 'postgres' : 'mysql',
    logging: false,
    dialectOptions: {
      ssl: {
        rejectUnauthorized: false // Crucial for connecting securely to hosted databases
      }
    }
  });
} else if (process.env.DB_DIALECT === 'mysql') {
  sequelize = new Sequelize(
    process.env.DB_NAME || 'o2h_task_db',
    process.env.DB_USER || 'root',
    process.env.DB_PASSWORD || '',
    {
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 3306,
      dialect: 'mysql',
      logging: false,
      pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
      }
    }
  );
} else {
  // Default to SQLite for local development out-of-the-box.
  // WARNING: SQLite requires native binaries (sqlite3) which are not supported on Vercel's serverless environment.
  // We wrap this in a try/catch. If it fails (e.g. on Vercel), we initialize a mock DB adapter to prevent boot crashes.
  try {
    sequelize = new Sequelize({
      dialect: 'sqlite',
      storage: process.env.VERCEL
        ? '/tmp/database.sqlite'
        : path.join(__dirname, '..', 'database.sqlite'),
      logging: false
    });
  } catch (error) {
    console.warn('SQLite dialect load failed. Activating Vercel database config placeholder...');
    
    class MockSequelize {
      constructor() {
        this.models = {};
      }
      define(modelName, attributes, options) {
        const MockModel = class {
          static associate() {}
          static belongsTo() {}
          static hasMany() {}
          static findOne() { throw new Error('Database connection is not configured. Please set the DATABASE_URL or MYSQL_URL environment variable in your Vercel Project settings.'); }
          static findByPk() { throw new Error('Database connection is not configured. Please set the DATABASE_URL or MYSQL_URL environment variable in your Vercel Project settings.'); }
          static count() { throw new Error('Database connection is not configured. Please set the DATABASE_URL or MYSQL_URL environment variable in your Vercel Project settings.'); }
          static create() { throw new Error('Database connection is not configured. Please set the DATABASE_URL or MYSQL_URL environment variable in your Vercel Project settings.'); }
          static findAndCountAll() { throw new Error('Database connection is not configured. Please set the DATABASE_URL or MYSQL_URL environment variable in your Vercel Project settings.'); }
        };
        MockModel.prototype.save = function() { throw new Error('Database connection is not configured. Please set the DATABASE_URL or MYSQL_URL environment variable in your Vercel Project settings.'); };
        MockModel.prototype.comparePassword = function() { return false; };
        
        this.models[modelName] = MockModel;
        return MockModel;
      }
      authenticate() {
        return Promise.reject(new Error('Database is not configured. Please set the DATABASE_URL or MYSQL_URL environment variable on Vercel.'));
      }
      sync() {
        return Promise.resolve();
      }
    }
    
    sequelize = new MockSequelize();
  }
}

module.exports = sequelize;
