require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const path = require('path');

const { initDb } = require('./db/init');
const publicRoutes = require('./routes/public.routes');
const apiRoutes = require('./routes/api.routes');
const piRoutes = require('./routes/pi.routes');
const integrationRoutes = require('./routes/integration.routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Security headers
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      upgradeInsecureRequests: null,
    },
  },
}));

// Behind Nginx / reverse proxy — see README
app.set('trust proxy', 1);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, '../public')));

// Routes
app.use('/', publicRoutes);
app.use('/api', apiRoutes);
app.use('/api/pi', piRoutes);
app.use('/api/integrations', integrationRoutes);

// Global error handler
app.use(errorHandler);

// Init DB and start server
initDb();
app.listen(PORT, () => {
  console.log(`[SERVER] Ispilua running at http://localhost:${PORT}`);
  console.log(`[SERVER] NODE_ENV=${process.env.NODE_ENV || 'development'}`);
});
