# PayTree Admin Backend

A dedicated backend service for the PayTree admin dashboard, completely separated from the main express backend.

## Features

- **Platform Statistics**: Real-time stats for transactions, merchants, and volumes
- **Transaction Management**: View, search, filter, and update transaction statuses
- **Merchant Management**: View merchants and toggle their active/blocked status
- **Minimal Dependencies**: Only includes what's needed for admin operations

## Setup

1. **Install dependencies**:
   ```bash
   cd admin-backend-new
   npm install
   ```

2. **Environment Variables**: Update `.env` file with your MongoDB URI and Tylt API credentials:
   ```
   NODE_ENV=development
   PORT=8081
   MONGO_URI=your_mongodb_connection_string
   API_KEY=your_tylt_api_key
   API_SECRET=your_tylt_api_secret
   CLIENT_URL=http://localhost:3001
   ```

3. **Run the server**:
   ```bash
   npm run dev
   ```

## API Endpoints

- `GET /api/admin/stats` - Platform statistics
- `GET /api/admin/transactions` - List all transactions with filters
- `GET /api/admin/transactions/:id` - Get transaction details
- `PUT /api/admin/transactions/:id/status` - Update transaction status
- `GET /api/admin/merchants` - List all merchants with stats
- `PUT /api/admin/merchants/:id/status` - Toggle merchant status
- `GET /api/health` - Health check

## Database

Uses the same MongoDB database as the main backend but only accesses:
- `users` collection (for merchant data)
- `transactions` collection (for transaction data)

## Port

Runs on port **8081** by default (different from main backend on 8080).