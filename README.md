# React Redux Async Cart

A React + Redux Toolkit demo application that manages a shopping cart with asynchronous persistence.

The frontend is built with Vite and uses Redux Toolkit for state management. A small Node.js backend stores cart data in a local JSON file and exposes a simple REST API.

## Tech Stack

- React 19
- Redux Toolkit
- React Redux
- Vite
- Node.js HTTP server (no framework)

## Features

- Product listing and cart UI
- Add/remove items from cart
- Global cart state with Redux Toolkit slices
- Async cart synchronization with backend (`GET /cart`, `PUT /cart`)
- User feedback notifications for pending/success/error request states
- Persistent cart storage in `backend/data/cart.json`

## Project Structure

```text
react-redux-async/
  backend/
    data/
      cart.json
    server.js
  public/
  src/
    components/
      Cart/
      Layout/
      Shop/
      UI/
    store/
      cart-actions.js
      cart-slice.js
      ui-slice.js
      index.js
    App.jsx
    main.jsx
    index.css
  index.html
  package.json
  vite.config.js
```

## Prerequisites

- Node.js 18+ (recommended LTS)
- npm 9+

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the backend server (port `3000`):

```bash
npm run start:backend
```

3. In a separate terminal, start the frontend dev server:

```bash
npm run dev
```

4. Open the app in your browser (Vite will print the exact URL, typically `http://localhost:5173`).

## Available Scripts

- `npm run dev` - Start Vite development server
- `npm run build` - Create a production build in `dist/`
- `npm run preview` - Preview the production build locally
- `npm run start:backend` - Start backend server at `http://localhost:3000`

## Backend API

Base URL: `http://localhost:3000`

### `GET /cart`

Returns the stored cart:

```json
{
  "items": [],
  "totalQuantity": 0
}
```

### `PUT /cart`

Stores the full cart payload.

Request body:

```json
{
  "items": [
    {
      "id": "p1",
      "name": "My Product",
      "price": 6,
      "quantity": 1,
      "totalPrice": 6
    }
  ],
  "totalQuantity": 1
}
```

Success response:

```json
{
  "message": "Cart stored successfully."
}
```

## Redux Flow

- `cart-slice.js` manages cart items, quantity, and `changed` flag.
- `ui-slice.js` manages cart visibility and notifications.
- `cart-actions.js` contains async thunks for fetching/sending cart data.
- On app load, cart data is fetched from backend.
- On cart updates, data is sent to backend (except the first render).

## Troubleshooting

- If requests fail, verify backend is running on port `3000`.
- If port `3000` is in use, stop the process using it and restart backend.
- If Vite fails to start, remove `node_modules` and lock file, then reinstall:

```bash
rm -rf node_modules package-lock.json
npm install
```

On Windows PowerShell:

```powershell
Remove-Item -Recurse -Force node_modules, package-lock.json
npm install
```

## Notes

- This project is educational and intentionally keeps the backend simple.
- The backend persists cart data to a local JSON file (not a database).
- CORS is enabled for local frontend-backend communication.

## License

No license specified.
