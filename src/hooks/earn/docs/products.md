# Products API Documentation

This document outlines the available endpoints for managing products in the system. The API is divided into two sections: Admin endpoints and User endpoints.

## Admin Endpoints

Base URL: `/admin/earn/products`

### Get All Products
```http
GET /admin/earn/products
```

Query Parameters:
- `page` (optional): Page number for pagination (default: 1)
- `limit` (optional): Number of items per page (default: 10)

Response:
```json
{
  "data": [
    {
      "id": "string",
      "currencyId": "string",
      "name": "string",
      "type": "flexible" | "locked",
      "description": "string",
      "lockPeriod": number,
      "annualRate": "string",
      "status": "active" | "inactive" | "coming_soon",
      "createdAt": "date",
      "updatedAt": "date"
    }
  ],
  "meta": {
    "total": number,
    "page": number,
    "limit": number,
    "totalPages": number
  }
}
```

### Get Product Details
```http
GET /admin/earn/products/:id
```

Path Parameters:
- `id`: Product ID

Response: Returns detailed product information including subscriptions and product snapshots.

### Create Product
```http
POST /admin/earn/products
```

Request Body:
```json
{
  "currencyId": "string",
  "name": "string",
  "type": "flexible" | "locked",
  "description": "string",
  "lockPeriod": number,
  "annualRate": "string",
  "status": "active" | "inactive" | "coming_soon"
}
```

### Update Product Status
```http
PUT /admin/earn/products/:id/status
```

Path Parameters:
- `id`: Product ID

Request Body:
```json
{
  "status": "active" | "inactive" | "coming_soon"
}
```

### Update Product Rate
```http
PUT /admin/earn/products/:id/rate
```

Path Parameters:
- `id`: Product ID

Request Body:
```json
{
  "annualRate": "string"
}
```

Example: `{ "annualRate": "0.05" }` for 5% per hour

## User Endpoints

Base URL: `/user/products`

### Get All Active Products
```http
GET /user/products
```

Query Parameters:
- `page` (optional): Page number for pagination (default: 1)
- `limit` (optional): Number of items per page (default: 10)

Response: Returns list of active products with their details.

### Get Product Details
```http
GET /user/products/:id
```

Path Parameters:
- `id`: Product ID

Response: Returns detailed product information.

## Data Types

### Product Types
- `flexible`: Products with flexible terms
- `locked`: Products with fixed lock periods

### Product Status
- `active`: Product is available for investment
- `inactive`: Product is not available
- `coming_soon`: Product will be available soon

## Error Responses

The API uses standard HTTP status codes:

- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found

Error response format:
```json
{
  "statusCode": number,
  "message": "string",
  "error": "string"
}
```
