const http = require('node:http');
const { events } = require('./events');

// The release label is set when the image is built. See the Dockerfile.
const release = process.env.APP_RELEASE || 'dev';
const commit = process.env.APP_COMMIT || 'unknown';

http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  if (req.url === '/health') return res.end(JSON.stringify({ status: 'ok' }));
  if (req.url === '/version') return res.end(JSON.stringify({ release, commit }));
  if (req.url === '/api/events') return res.end(JSON.stringify(events));
  res.writeHead(404).end(JSON.stringify({ error: 'not found' }));
}).listen(3000, '0.0.0.0', () => console.log(`Events API ${release} (${commit}) on 3000`));
