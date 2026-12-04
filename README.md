# SmartStock – E-Commerce with Smart Inventory (MERN)
Storefront + live inventory dashboard + 3D hero + inventory-aware chatbot.

Stack: MongoDB, Express, React (Vite), Node, three.js (react-three-fiber), Recharts

## Features
- Atomic checkout: stock is decremented with a conditional update and rolled back on failure (no overselling)
- Smart inventory: days-of-stock forecast, low/critical alerts, reorder suggestions (14-day cover)
- 3D animated hero (floating inventory crates, orbit controls)
- StockBot chatbot answering from live DB data (stock, price, low-stock, top seller)
- Auto-refreshing dashboard, responsive, keyboard accessible, reduced-motion aware

## Run
Needs Node 18+ and MongoDB running locally (or a free MongoDB Atlas URI in server/.env).
Use two terminals:

    # Terminal 1 - API
    cd server
    npm install
    npm run seed
    npm run dev

    # Terminal 2 - website
    cd client
    npm install
    npm run dev          # open http://localhost:5173

Optional: copy server/.env.example to server/.env to change MONGO_URI or PORT.

## Troubleshooting
- "MongoDB connection failed": start MongoDB, or paste your Atlas connection string as MONGO_URI in server/.env.
- Page shows "Cannot reach the API": the server (port 5000) is not running, or you skipped npm run seed.
- Port 5000 busy (macOS): set PORT=5001 in server/.env and change the proxy target in client/vite.config.js.

## API
GET /api/products, POST /api/orders, GET /api/insights, POST /api/chat

## Extend
JWT auth + admin role, Socket.IO live updates, Stripe checkout, LLM chatbot, IoT/barcode stock webhooks.
