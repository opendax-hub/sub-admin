# Rewards Admin API Documentation

## Overview
The Rewards Admin API provides endpoints for managing and analyzing user rewards data. All endpoints are prefixed with `/admin/rewards`.

## Base URL
```
/admin/rewards
```

## Authentication
All endpoints require admin authentication. Include appropriate authentication headers in your requests.

---

## Endpoints

### 1. List Rewards
**GET** `/admin/rewards`

Retrieve a paginated list of rewards with optional filtering.

#### Query Parameters
| Parameter | Type | Required | Default | Description | Example |
|-----------|------|----------|---------|-------------|---------|
| `uid` | string | No | - | Filter by user ID | `ID12345678` |
| `currency_id` | string | No | - | Filter by currency ID | `usdt` |
| `product_type` | string | No | - | Filter by product type | `flexible` |
| `language` | string | No | `en` | Response language | `en`, `ko`, `ru`, `zh` |
| `page` | number | No | `1` | Page number (minimum: 1) | `1` |
| `limit` | number | No | `10` | Items per page (minimum: 1) | `10` |

#### Example Request
```http
GET /admin/rewards?uid=ID12345678&currency_id=usdt&page=1&limit=10&language=en
```

#### Response
```json
{
  "data": [
    {
      "_id": "64f1a2b3c4d5e6f7g8h9i0j1",
      "member_id": "12345",
      "uid": "ID12345678",
      "currency_id": "usdt",
      "amount": "100.00000000",
      "usdt_amount": "100.00000000",
      "product_type": "flexible",
      "created_at": "2024-08-15T10:30:00.000Z",
      "updated_at": "2024-08-15T10:30:00.000Z"
    }
  ],
  "meta": {
    "total": 150,
    "page": 1,
    "limit": 10,
    "totalPages": 15
  },
  "cache": false
}
```

#### Response Fields
- **data**: Array of reward objects
  - **_id**: Unique reward identifier
  - **member_id**: Member ID
  - **uid**: User ID
  - **currency_id**: Currency identifier
  - **amount**: Reward amount in original currency
  - **usdt_amount**: Reward amount in USDT
  - **product_type**: Type of product (e.g., "flexible")
  - **created_at**: Creation timestamp
  - **updated_at**: Last update timestamp
- **meta**: Pagination metadata
  - **total**: Total number of records
  - **page**: Current page number
  - **limit**: Items per page
  - **totalPages**: Total number of pages
- **cache**: Whether the response was served from cache

---

### 2. Get Reward Detail
**GET** `/admin/rewards/{id}`

Retrieve detailed information about a specific reward.

#### Path Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Reward ID |

#### Example Request
```http
GET /admin/rewards/64f1a2b3c4d5e6f7g8h9i0j1
```

#### Response
```json
{
  "_id": "64f1a2b3c4d5e6f7g8h9i0j1",
  "member_id": "12345",
  "uid": "ID12345678",
  "currency_id": "usdt",
  "amount": "10000000000",
  "usdt_amount": "100.00000000",
  "product_type": "flexible",
  "created_at": "2024-08-15T10:30:00.000Z",
  "updated_at": "2024-08-15T10:30:00.000Z"
}
```

#### Error Responses
- **404 Not Found**: When reward with the specified ID doesn't exist
```json
{
  "statusCode": 404,
  "message": "Wallet history not found"
}
```

---

### 3. Get Total Rewards by User
**GET** `/admin/rewards/analytics/total`

Get the total reward amount (in USDT) for a specific user.

#### Query Parameters
| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `uid` | string | Yes | User ID | `ID12345678` |

#### Example Request
```http
GET /admin/rewards/analytics/total?uid=ID12345678
```

#### Response
```json
{
  "totalAmount": 1250.75,
  "cache": false
}
```

#### Response Fields
- **totalAmount**: Total reward amount in USDT
- **cache**: Whether the response was served from cache

---

### 4. Get Total Rewards by User in Date Range
**GET** `/admin/rewards/analytics/total-range`

Get the total reward amount (in USDT) for a specific user within a date range.

#### Query Parameters
| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `uid` | string | Yes | User ID | `ID12345678` |
| `startDate` | string | Yes | Start date (ISO 8601 format) | `2024-08-01T00:00:00.000Z` |
| `endDate` | string | Yes | End date (ISO 8601 format) | `2024-08-31T23:59:59.999Z` |
| `clearCache` | string | No | Whether to bypass cache (default: `false`) | `true` |

#### Example Request
```http
GET /admin/rewards/analytics/total-range?uid=ID12345678&startDate=2024-08-01T00:00:00.000Z&endDate=2024-08-31T23:59:59.999Z&clearCache=false
```

#### Response
```json
{
  "totalAmount": 450.25,
  "cache": false
}
```

#### Response Fields
- **totalAmount**: Total reward amount in USDT for the specified date range
- **cache**: Whether the response was served from cache

---

### 5. Get Currencies by User
**GET** `/admin/rewards/analytics/currencies`

Get a list of distinct currencies for a specific user.

#### Query Parameters
| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `uid` | string | Yes | User ID | `ID12345678` |

#### Example Request
```http
GET /admin/rewards/analytics/currencies?uid=ID12345678
```

#### Response
```json
[
  { "_id": "usdt" },
  { "_id": "btc" },
  { "_id": "eth" }
]
```

#### Response Fields
- Array of objects with **_id** field containing the currency identifier

---

## Error Responses

### Common Error Responses

#### 400 Bad Request
```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "error": "Bad Request"
}
```

#### 401 Unauthorized
```json
{
  "statusCode": 401,
  "message": "Unauthorized"
}
```

#### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Resource not found"
}
```

#### 500 Internal Server Error
```json
{
  "statusCode": 500,
  "message": "Internal server error"
}
```

---

## Data Models

### Reward Object
```typescript
interface Reward {
  _id: string;                    // Unique identifier
  member_id: string;              // Member ID
  uid: string;                    // User ID
  currency_id: string;            // Currency identifier
  amount: string;                 // Amount in original currency (string format)
  usdt_amount: string;            // Amount in USDT (string format)
  product_type: string;           // Product type (e.g., "flexible")
  created_at: Date;               // Creation timestamp
  updated_at: Date;               // Last update timestamp
}
```

### Pagination Meta
```typescript
interface PaginationMeta {
  total: number;                  // Total number of records
  page: number;                   // Current page number
  limit: number;                  // Items per page
  totalPages: number;             // Total number of pages
}
```

### List Response
```typescript
interface ListResponse {
  data: Reward[];                 // Array of reward objects
  meta: PaginationMeta;           // Pagination metadata
  cache: boolean;                 // Cache indicator
}
```

### Total Amount Response
```typescript
interface TotalAmountResponse {
  totalAmount: number;            // Total amount in USDT
  cache: boolean;                 // Cache indicator
}
```

---

## Notes

1. **Currency Format**: All amounts are returned as strings to maintain precision for decimal values.

2. **Caching**: Some endpoints support caching. The `cache` field in responses indicates whether the data was served from cache.

3. **Date Format**: All dates are in ISO 8601 format (UTC).

4. **Pagination**: Page numbers start from 1, not 0.

5. **Filtering**: When filtering by `uid`, `currency_id`, or `product_type`, partial matches are not supported - exact matches are required.

6. **Language Support**: The `language` parameter affects the response format and any localized content (currently supports: en, ko, ru, zh).

7. **Rate Limiting**: API endpoints may be subject to rate limiting. Check response headers for rate limit information.

8. **Authentication**: All endpoints require valid admin authentication. Include appropriate authentication headers in your requests.
