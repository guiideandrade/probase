const http = require('http');
const path = require('path');
const fs = require('fs');

const host = process.env.HOST || '0.0.0.0';
const port = Number(process.env.PORT) || 3000;
const root = __dirname;

const mimeTypes = {
  '.html': 'text/html; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

function getFilePath(urlPath) {
  const cleanedPath = urlPath.split('?')[0].split('#')[0];
  if (cleanedPath === '/' || cleanedPath === '') {
    return path.join(root, 'home-page.html');
  }
  return path.join(root, cleanedPath);
}

function sendResponse(res, statusCode, contentType, body) {
  res.writeHead(statusCode, { 'Content-Type': contentType });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const filePath = getFilePath(req.url);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = mimeTypes[ext] || 'application/octet-stream';

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      sendResponse(res, 404, 'text/plain; charset=UTF-8', 'Not Found');
      return;
    }

    fs.createReadStream(filePath)
      .on('error', () => sendResponse(res, 500, 'text/plain; charset=UTF-8', 'Server Error'))
      .on('open', () => res.writeHead(200, { 'Content-Type': contentType }))
      .pipe(res);
  });
});

server.listen(port, host, () => {
  console.log(`Serving static files from ${root} on http://${host}:${port}`);
});
