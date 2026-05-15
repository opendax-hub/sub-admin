# Admin Withdraw History Module

This module provides comprehensive API endpoints for managing withdraw history records in the wallet system. It allows administrators to view, filter, and update withdraw history with advanced pagination and search capabilities.

## 🚀 Features

- **📊 Advanced Filtering**: Filter by currency, member ID, UID, status, and date ranges
- **📄 Pagination Support**: All list endpoints support pagination with customizable page size
- **📈 Statistics Dashboard**: Get overview statistics of withdraw history records
- **🔄 Status Management**: Update withdraw history status and related information
- **🔍 Comprehensive Search**: Multiple endpoints for different search criteria
- **📝 Full Documentation**: Complete Swagger API documentation
- **🌐 Internationalization**: Support for multiple languages
- **✅ Validation**: Comprehensive request validation with error handling

## 📋 API Endpoints

### 1. Get All Withdraw History
```http
GET /admin/wallet/withdraw-history/list
```

**Query Parameters:**
| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `page` | number | No | 1 | Page number for pagination |
| `limit` | number | No | 20 | Items per page |
| `withdraw_currency` | string | No | - | Filter by withdraw currency |
| `member_id` | string | No | - | Filter by member ID |
| `uid` | string | No | - | Filter by UID |
| `status` | enum | No | - | Filter by status |
| `start_date` | string | No | - | Filter by start date (YYYY-MM-DD) |
| `end_date` | string | No | - | Filter by end date (YYYY-MM-DD) |

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "peatioWithdrawId": "12345",
      "memberId": "123456",
      "uid": "abc123",
      "withdrawCurrency": "eth",
      "withdrawAmount": "1.5",
      "feeAmount": "0.001",
      "feeCurrency": "eth",
      "status": "completed",
      "failureReason": null,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T01:00:00.000Z"
    }
  ],
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 20,
    "totalPages": 5
  }
}
```

### 2. Get Withdraw History by ID
```http
GET /admin/wallet/withdraw-history/detail/:id
```

**Path Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | string | Withdraw history ID |

### 3. Get Withdraw History by Member ID
```http
GET /admin/wallet/withdraw-history/member/:memberId
```

**Path Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `memberId` | string | Member ID |

**Query Parameters:** Same as list endpoint

### 4. Update Withdraw History
```http
PUT /admin/wallet/withdraw-history/update
```

**Request Body:**
```json
{
  "id": "1",
  "status": "completed",
  "failure_reason": "Transaction failed due to insufficient funds",
  "peatio_withdraw_id": "12345"
}
```

**Request Fields:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Withdraw history ID |
| `status` | enum | No | New status (pending, processing, completed, failed, cancelled) |
| `failure_reason` | string | No | Failure reason when status is failed |
| `peatio_withdraw_id` | string | No | Peatio withdraw ID for completed transactions |

### 5. Get Statistics
```http
GET /admin/wallet/withdraw-history/stats
```

**Response:**
```json
{
  "success": true,
  "data": {
    "total": 1000,
    "pending": 50,
    "processing": 25,
    "completed": 800,
    "failed": 100,
    "cancelled": 25
  }
}
```

### 6. Get Withdraw History by Currency
```http
GET /admin/wallet/withdraw-history/currency/:currency
```

**Path Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `currency` | string | Currency code (e.g., eth, btc) |

### 7. Get Withdraw History by Status
```http
GET /admin/wallet/withdraw-history/status/:status
```

**Path Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| `status` | enum | Status (pending, processing, completed, failed, cancelled) |

## 📊 Data Structure

### WithdrawHistory Entity
```typescript
interface WithdrawHistory {
  id: string;                           // Primary key
  peatioWithdrawId: string | null;      // Peatio withdraw ID
  memberId: string;                     // Member ID
  uid: string;                          // Unique identifier
  withdrawCurrency: string;             // Withdraw currency code
  withdrawAmount: string;               // Withdraw amount (decimal)
  feeAmount: string;                    // Fee amount (decimal)
  feeCurrency: string;                  // Fee currency code
  status: WithdrawStatus;               // Current status
  failureReason: string | null;         // Failure reason if failed
  createdAt: Date;                      // Creation timestamp
  updatedAt: Date | null;               // Last update timestamp
}

enum WithdrawStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled'
}
```

## 🔧 Usage Examples

### Get all pending ETH withdraws
```bash
curl -X GET "http://localhost:3000/admin/wallet/withdraw-history/list?status=pending&withdraw_currency=eth&page=1&limit=50"
```

### Get withdraw history for a specific member
```bash
curl -X GET "http://localhost:3000/admin/wallet/withdraw-history/member/123456?page=1&limit=20"
```

### Update a withdraw to completed status
```bash
curl -X PUT "http://localhost:3000/admin/wallet/withdraw-history/update" \
  -H "Content-Type: application/json" \
  -d '{
    "id": "1",
    "status": "completed",
    "peatio_withdraw_id": "12345"
  }'
```

### Get statistics
```bash
curl -X GET "http://localhost:3000/admin/wallet/withdraw-history/stats"
```

### Get failed withdraws for BTC
```bash
curl -X GET "http://localhost:3000/admin/wallet/withdraw-history/currency/btc?status=failed"
```

## 🚨 Error Handling

The module includes comprehensive error handling with appropriate HTTP status codes:

| Status Code | Description |
|-------------|-------------|
| 200 | Success |
| 400 | Bad Request (validation errors) |
| 404 | Resource not found |
| 500 | Internal server error |

**Error Response Format:**
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error information"
}
```

## 🔒 Security

- All endpoints require proper authentication
- Input validation prevents injection attacks
- Database queries are parameterized
- Error messages don't expose sensitive information

## 📦 Dependencies

- `@nestjs/common`: Core NestJS functionality
- `@nestjs/typeorm`: Database ORM
- `@nestjs/swagger`: API documentation
- `class-validator`: Request validation
- `class-transformer`: Data transformation
- `nestjs-i18n`: Internationalization support
- `typeorm`: Database query builder

## 🗄️ Database

This module uses the `walletConnection` database connection and works with the `WithdrawHistory` entity from the `wallet_production` schema.

**Database Table:** `wallet_production.withdraw_history`

## 🧪 Testing

The module includes comprehensive error handling and validation. To test the endpoints:

1. **Start the development server:**
   ```bash
   npm run start:debug
   ```

2. **Access Swagger documentation:**
   ```
   http://localhost:3000/api
   ```

3. **Test endpoints using curl or Postman**

## 📝 Notes

- All currency codes are automatically converted to lowercase
- Date filters use MySQL DATE() function for accurate date comparison
- Pagination is zero-based internally but one-based in API responses
- Statistics are calculated in real-time from the database
- All timestamps are in UTC format

## 🤝 Contributing

When modifying this module:

1. Follow the existing code patterns
2. Add proper validation for new fields
3. Update Swagger documentation
4. Test all endpoints thoroughly
5. Update this README if API changes

## 📞 Support

For issues or questions about this module, please refer to the main project documentation or contact the development team. 