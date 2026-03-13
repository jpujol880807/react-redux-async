import { createServer } from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const dataDir = join(__dirname, 'data');
const cartFilePath = join(dataDir, 'cart.json');
const PORT = 3000;

const defaultCart = {
  items: [],
  totalQuantity: 0,
};

const sendJson = (res, statusCode, data) => {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,PUT,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(data));
};

const ensureStorage = async () => {
  await mkdir(dataDir, { recursive: true });
  try {
    await readFile(cartFilePath, 'utf-8');
  } catch {
    await writeFile(cartFilePath, JSON.stringify(defaultCart, null, 2));
  }
};

const readCart = async () => {
  try {
    const file = await readFile(cartFilePath, 'utf-8');
    return JSON.parse(file);
  } catch {
    return defaultCart;
  }
};

const writeCart = async (cart) => {
  await writeFile(cartFilePath, JSON.stringify(cart, null, 2));
};

const getBody = (req) =>
  new Promise((resolve, reject) => {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk;
    });

    req.on('end', () => {
      resolve(body);
    });

    req.on('error', (error) => {
      reject(error);
    });
  });

const isValidCartPayload = (payload) =>
  payload && Array.isArray(payload.items) && typeof payload.totalQuantity === 'number';

const server = createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,PUT,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  if (req.url === '/cart' && req.method === 'GET') {
    const cart = await readCart();
    sendJson(res, 200, cart);
    return;
  }

  if (req.url === '/cart' && req.method === 'PUT') {
    try {
      const rawBody = await getBody(req);
      const cartPayload = JSON.parse(rawBody || '{}');

      if (!isValidCartPayload(cartPayload)) {
        sendJson(res, 400, { message: 'Invalid cart payload.' });
        return;
      }

      const cartToStore = {
        items: cartPayload.items,
        totalQuantity: cartPayload.totalQuantity,
      };

      await writeCart(cartToStore);
      sendJson(res, 200, { message: 'Cart stored successfully.' });
    } catch {
      sendJson(res, 500, { message: 'Failed to update cart.' });
    }
    return;
  }

  sendJson(res, 404, { message: 'Route not found.' });
});

ensureStorage()
  .then(() => {
    server.listen(PORT, () => {
      console.log(`Backend server running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to initialize backend storage.', error);
    process.exit(1);
  });
