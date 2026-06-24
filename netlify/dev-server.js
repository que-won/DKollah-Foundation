import http from 'http';
import url from 'url';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Load environment variables
dotenv.config({ path: '../.env.local' });

const __dirname = dirname(fileURLToPath(import.meta.url));

// Import function handlers
const contactHandler = (await import('./functions/contact.js')).handler;
const newsletterHandler = (await import('./functions/newsletter.js')).handler;
const commentsHandler = (await import('./functions/comments.js')).handler;
const paymentHandler = (await import('./functions/verify-payment.js')).handler;
const cloudinaryHandler = (await import('./functions/cloudinary.js')).handler;

const PORT = 3000;

// Create server
const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // Handle preflight
  if (method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  try {
    // Mock event object similar to Netlify Functions
    let bodyString = '';
    
    if (req.headers['content-type']?.includes('application/json')) {
      bodyString = await new Promise((resolve, reject) => {
        let data = '';
        req.on('data', (chunk) => (data += chunk));
        req.on('end', () => resolve(data));
        req.on('error', reject);
      });
    }

    const event = {
      httpMethod: method,
      path: pathname,
      body: bodyString, // Keep as string - handlers will parse it
      headers: req.headers,
      queryStringParameters: parsedUrl.query,
    };

    // Route to appropriate handler
    let response;
    if (pathname.includes('/contact')) {
      response = await contactHandler(event);
    } else if (pathname.includes('/newsletter')) {
      response = await newsletterHandler(event);
    } else if (pathname.includes('/comments')) {
      response = await commentsHandler(event);
    } else if (pathname.includes('/verify-payment')) {
      response = await paymentHandler(event);
    } else if (pathname.includes('/cloudinary')) {
      response = await cloudinaryHandler(event);
    } else {
      response = {
        statusCode: 404,
        body: JSON.stringify({ message: 'Endpoint not found' }),
      };
    }

    // Send response
    res.writeHead(response.statusCode || 200, response.headers || {});
    res.end(response.body || '');
  } catch (error) {
    console.error('Server error:', error);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: error.message }));
  }
});

server.listen(PORT, () => {
  console.log(`\n✅ Backend running on http://localhost:${PORT}/.netlify/functions/`);
  console.log(`   Available endpoints:`);
  console.log(`   - POST http://localhost:${PORT}/.netlify/functions/contact`);
  console.log(`   - POST http://localhost:${PORT}/.netlify/functions/newsletter`);
  console.log(`   - POST/GET http://localhost:${PORT}/.netlify/functions/comments`);
  console.log(`   - POST http://localhost:${PORT}/.netlify/functions/verify-payment\n`);
});
