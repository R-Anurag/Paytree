# PayTree Admin Dashboard - Testing Guide

## 🚀 **Quick Start**

### **Step 1: Start Backend Server**
```bash
# Option 1: Use batch file
double-click start-backend.bat

# Option 2: Manual start
cd express-backend
npm start
```

**Expected Output:**
```
✅ MongoDB connected successfully
🚀 Server running on port 8080 in development mode
```

### **Step 2: Test Backend Health**
Open browser: `http://localhost:8080/api/health`

**Expected Response:**
```json
{
  "success": true,
  "message": "PayTree Backend is running",
  "timestamp": "2024-03-20T10:30:00.000Z",
  "routes": {
    "admin": "/api/admin/*",
    "transactions": "/api/transactions",
    "merchants": "/api/merchant",
    "auth": "/api/auth"
  }
}
```

### **Step 3: Test Admin APIs**
```bash
# Run test script
node test-admin-api.js
```

**Expected Output:**
```
🧪 Testing Admin API Endpoints...

1. Testing /api/admin/stats
✅ Stats: SUCCESS

2. Testing /api/admin/transactions
✅ Transactions: SUCCESS
   Found X transactions

3. Testing /api/admin/merchants
✅ Merchants: SUCCESS
   Found X merchants

🏁 Test Complete
```

### **Step 4: Start Admin Dashboard**
```bash
# Option 1: Use batch file
double-click start-admin-dashboard.bat

# Option 2: Manual start
cd paytreedashboard
npm run dev
```

**Expected Output:**
```
▲ Next.js 16.0.0
- Local:        http://localhost:3000
- Ready in 2.1s
```

---

## 🔧 **Troubleshooting**

### **Issue 1: "Failed to fetch" Errors**

**Cause:** Backend server not running or wrong port

**Solutions:**
1. **Check backend is running:**
   ```bash
   curl http://localhost:8080/api/health
   ```

2. **Check MongoDB connection:**
   - Ensure MongoDB is running
   - Verify MONGO_URI in `.env` file

3. **Check CORS configuration:**
   - Backend allows `http://localhost:3000` and `http://localhost:3001`

### **Issue 2: Empty Data in Dashboard**

**Cause:** No transactions/merchants in database

**Solutions:**
1. **Create test merchant:**
   - Use merchant signup at `http://localhost:3000/signup`

2. **Create test transaction:**
   - Use payment creation in merchant dashboard

3. **Check database:**
   ```javascript
   // In MongoDB shell
   use your_database_name
   db.transactions.find().limit(5)
   db.users.find().limit(5)
   ```

### **Issue 3: CORS Errors**

**Cause:** Frontend running on different port

**Solution:**
Update CORS in `express-backend/index.js`:
```javascript
origin: ["http://localhost:3000", "http://localhost:3001", "http://localhost:YOUR_PORT"]
```

---

## 📊 **API Testing**

### **Test Platform Stats**
```bash
curl http://localhost:8080/api/admin/stats
```

### **Test Transactions**
```bash
curl "http://localhost:8080/api/admin/transactions?page=1&limit=5"
```

### **Test Merchants**
```bash
curl "http://localhost:8080/api/admin/merchants?page=1&limit=5"
```

### **Test Transaction Update**
```bash
curl -X PUT http://localhost:8080/api/admin/transactions/TRANSACTION_ID/status \
  -H "Content-Type: application/json" \
  -d '{"status": "Completed", "reason": "Admin update"}'
```

### **Test Merchant Block**
```bash
curl -X PUT http://localhost:8080/api/admin/merchants/MERCHANT_ID/status \
  -H "Content-Type: application/json" \
  -d '{"action": "block", "reason": "Admin action"}'
```

---

## 🎯 **Expected Behavior**

### **Admin Dashboard Should Show:**
1. **Platform Statistics:**
   - Total merchants, transactions, volume
   - Success rates and status breakdown
   - Recent activity feed

2. **Transaction Table:**
   - All transactions across all merchants
   - Filtering by status, network, search
   - Pagination with proper navigation
   - Status update functionality

3. **Merchant Directory:**
   - All registered merchants with stats
   - Block/unblock functionality
   - Search and filtering
   - Transaction volume per merchant

---

## 🔍 **Debug Steps**

### **1. Check Backend Logs**
Look for these in backend console:
```
✅ MongoDB connected successfully
✅ Updated existing transaction: ORDER_ID
📦 Tylt Webhook Event: {...}
```

### **2. Check Frontend Console**
Look for these errors:
- `Failed to fetch` - Backend not running
- `CORS error` - CORS configuration issue
- `404 Not Found` - Wrong API endpoint

### **3. Check Network Tab**
In browser DevTools > Network:
- API calls should return 200 status
- Response should have `success: true`
- Check request/response headers

---

## ✅ **Success Checklist**

- [ ] Backend server starts without errors
- [ ] Health check endpoint responds
- [ ] MongoDB connection successful
- [ ] Admin APIs return data
- [ ] Frontend loads without errors
- [ ] Dashboard shows statistics
- [ ] Transaction table loads data
- [ ] Merchant directory loads data
- [ ] Filtering and search work
- [ ] Status updates work
- [ ] Merchant blocking works

---

## 🆘 **Still Having Issues?**

1. **Check Environment Variables:**
   ```bash
   # In express-backend/.env
   MONGO_URI=your_mongodb_connection
   API_KEY=your_tylt_api_key
   API_SECRET=your_tylt_api_secret
   ```

2. **Restart Everything:**
   ```bash
   # Stop all processes
   # Restart backend
   cd express-backend && npm start
   # Restart frontend
   cd paytreedashboard && npm run dev
   ```

3. **Check Ports:**
   - Backend: `http://localhost:8080`
   - Admin Dashboard: `http://localhost:3000`
   - Merchant Frontend: Different port if running

The admin dashboard should now be fully functional with complete transaction and merchant management capabilities!