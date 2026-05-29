require('dotenv').config();

const http = require('http');
const { app } = require('./src/app');
const { attachRealtimeServer } = require('./src/modules/realtime/realtime.server');
const { config } = require('./src/config/env');

const server = http.createServer(app);
attachRealtimeServer(server);

server.listen(config.port, () => {
  console.log(`API running on http://localhost:${config.port}`);
});
