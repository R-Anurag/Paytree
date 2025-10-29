# PayTree Store Backend API Specification

## Phase 1: Core Backend Implementation

### Database Collections

#### stores
```javascript
{
  _id: ObjectId,
  userId: ObjectId, // Reference to merchant user
  storeName: String,
  bio: String,
  theme: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

#### services
```javascript
{
  _id: ObjectId,
  storeId: ObjectId, // Reference to store
  title: String,
  description: String,
  price: Number,
  currency: String, // USDT, USDC, DAI
  isActive: Boolean,
  order: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### API Endpoints

#### Store Configuration
- `GET /api/store/config` - Get merchant's store config
- `POST /api/store/config` - Create new store
- `PUT /api/store/config` - Update store configuration

#### Services Management
- `GET /api/store/services` - Get all services for merchant's store
- `POST /api/store/services` - Add new service
- `PUT /api/store/services/:id` - Update service
- `DELETE /api/store/services/:id` - Delete service
- `PUT /api/store/services/:id/toggle` - Toggle active status

### Authentication Middleware
- JWT token validation
- Merchant ownership verification
- Rate limiting

### Validation Rules
- Store name: required, 3-50 characters
- Bio: max 500 characters
- Service title: required, 3-100 characters
- Service price: required, min 0.01
- Currency: must be USDT, USDC, or DAI

### Response Format
```javascript
{
  success: boolean,
  data?: any,
  message?: string,
  error?: string
}
```

## Implementation Priority
1. Set up MongoDB collections with indexes
2. Create authentication middleware
3. Implement store CRUD operations
4. Implement services CRUD operations
5. Add validation and error handling
6. Add rate limiting and security measures