# Withdraw Email Jobs Management API

This module provides comprehensive API endpoints for viewing and managing withdraw email jobs in the wallet system. It handles the monitoring and management of email notifications for withdraw events.

## Features

- **Read Operations**: View and retrieve withdraw email jobs with advanced filtering
- **Advanced Filtering**: Filter by member ID, withdraw currency, email status, and date ranges
- **Pagination**: Support for paginated results with configurable limits and offsets
- **Status Management**: Track email status (pending, sent, failed) with retry capabilities
- **Statistics**: Get comprehensive statistics about withdraw email jobs
- **Retry Mechanism**: Retry failed email jobs with configurable limits
- **Validation**: Comprehensive input validation with internationalization support

## API Endpoints

### Base URL
```
/admin/wallet/withdraw-email-jobs
```

### Endpoints

#### 1. List Withdraw Email Jobs
- **GET** `/list`
- **Description**: Get all withdraw email jobs with filtering and pagination
- **Query Parameters**:
  - `member_id` (optional): Filter by member ID
  - `withdraw_currency` (optional): Filter by withdraw currency
  - `status` (optional): Filter by email status (pending, sent, failed)
  - `limit` (optional): Number of records to return (default: 10)
  - `offset` (optional): Number of records to skip (default: 0)
  - `created_from` (optional): Filter by created date from (ISO date string)
  - `created_to` (optional): Filter by created date to (ISO date string)

#### 2. Get Withdraw Email Job by ID
- **GET** `/detail/:id`
- **Description**: Get a specific withdraw email job by its ID
- **Path Parameters**:
  - `id`: Withdraw email job ID

#### 3. Get Withdraw Email Job by Withdraw History ID
- **GET** `/withdraw-history/:withdrawHistoryId`
- **Description**: Get withdraw email job by withdraw history ID
- **Path Parameters**:
  - `withdrawHistoryId`: Withdraw history ID

#### 4. Get Withdraw Email Jobs by Member ID
- **GET** `/member/:memberId`
- **Description**: Get all withdraw email jobs for a specific member
- **Path Parameters**:
  - `memberId`: Member ID
- **Query Parameters**:
  - `limit` (optional): Number of records to return (default: 10)
  - `offset` (optional): Number of records to skip (default: 0)

#### 5. Get Withdraw Email Jobs by Status
- **GET** `/status/:status`
- **Description**: Get withdraw email jobs by email status
- **Path Parameters**:
  - `status`: Email status (pending, sent, failed)
- **Query Parameters**:
  - `limit` (optional): Number of records to return (default: 10)
  - `offset` (optional): Number of records to skip (default: 0)

#### 6. Get Withdraw Email Jobs by Currency
- **GET** `/currency/:currency`
- **Description**: Get withdraw email jobs by withdraw currency
- **Path Parameters**:
  - `currency`: Withdraw currency (e.g., eth, btc, usdt)
- **Query Parameters**:
  - `limit` (optional): Number of records to return (default: 10)
  - `offset` (optional): Number of records to skip (default: 0)

#### 7. Retry Failed Jobs
- **POST** `/retry-failed`
- **Description**: Retry failed withdraw email jobs
- **Query Parameters**:
  - `limit` (optional): Number of failed jobs to retry (default: 10)

#### 8. Get Statistics
- **GET** `/stats`
- **Description**: Get comprehensive statistics about withdraw email jobs
- **Returns**: Total count, pending count, sent count, failed count, and average retry count

#### 9. Check Withdraw Email Job Existence
- **GET** `/check/:withdrawHistoryId`
- **Description**: Check if a withdraw email job exists for a specific withdraw history ID
- **Path Parameters**:
  - `withdrawHistoryId`: Withdraw history ID

## Data Transfer Objects (DTOs)

### GetWithdrawEmailJobsDto
```typescript
{
  member_id?: string;          // Optional: Filter by member ID
  withdraw_currency?: string;   // Optional: Filter by withdraw currency
  status?: 'pending' | 'sent' | 'failed';  // Optional: Filter by email status
  limit?: number;              // Optional: Number of records to return (default: 10)
  offset?: number;             // Optional: Number of records to skip (default: 0)
  created_from?: string;       // Optional: Filter by created date from (ISO date string)
  created_to?: string;         // Optional: Filter by created date to (ISO date string)
}
```

## Response Formats

### Success Response
```json
{
  "data": [...],
  "total": 100,
  "limit": 10,
  "offset": 0
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description"
}
```

### Statistics Response
```json
{
  "total": 1000,
  "pending": 50,
  "sent": 900,
  "failed": 50,
  "averageRetryCount": 1.5
}
```

## Usage Examples

### Get withdraw email jobs with filtering
```bash
curl -X GET "http://localhost:3000/admin/wallet/withdraw-email-jobs/list?member_id=987654321&status=pending&limit=20&offset=0"
```

### Get withdraw email job by ID
```bash
curl -X GET "http://localhost:3000/admin/wallet/withdraw-email-jobs/detail/123456789"
```

### Get withdraw email job by withdraw history ID
```bash
curl -X GET "http://localhost:3000/admin/wallet/withdraw-email-jobs/withdraw-history/987654321"
```

### Get withdraw email jobs by member
```bash
curl -X GET "http://localhost:3000/admin/wallet/withdraw-email-jobs/member/987654321?limit=10&offset=0"
```

### Get withdraw email jobs by status
```bash
curl -X GET "http://localhost:3000/admin/wallet/withdraw-email-jobs/status/failed?limit=50"
```

### Get withdraw email jobs by currency
```bash
curl -X GET "http://localhost:3000/admin/wallet/withdraw-email-jobs/currency/eth?limit=20&offset=0"
```

### Retry failed jobs
```bash
curl -X POST "http://localhost:3000/admin/wallet/withdraw-email-jobs/retry-failed?limit=50"
```

### Get statistics
```bash
curl -X GET http://localhost:3000/admin/wallet/withdraw-email-jobs/stats
```

### Check if withdraw email job exists
```bash
curl -X GET "http://localhost:3000/admin/wallet/withdraw-email-jobs/check/987654321"
```

## Database Schema

The module uses the `WithdrawEmailJobs` entity with the following structure:

- `id`: Primary key (bigint)
- `withdrawHistoryId`: Withdraw history ID (bigint, unique)
- `memberId`: Member ID (bigint)
- `withdrawCurrency`: Withdraw currency (varchar)
- `withdrawAmount`: Withdraw amount (decimal)
- `feeAmount`: Fee amount (decimal)
- `status`: Email status enum (pending, sent, failed)
- `retryCount`: Retry count (int)
- `lastAttemptAt`: Last attempt timestamp (datetime, nullable)
- `errorMessage`: Error message (varchar, nullable)
- `createdAt`: Creation timestamp (datetime)
- `updatedAt`: Update timestamp (datetime)

## Error Handling

The module includes comprehensive error handling for:
- Validation errors (400 Bad Request)
- Not found errors (404 Not Found)
- Database errors (500 Internal Server Error)

All errors are logged and include appropriate error messages for debugging and monitoring.

## Internationalization

The module supports internationalization (i18n) for validation messages and error responses, following the existing patterns in the codebase.

## Dependencies

- `@nestjs/common`: NestJS core functionality
- `@nestjs/typeorm`: TypeORM integration
- `typeorm`: Database ORM
- `class-validator`: Input validation
- `class-transformer`: Data transformation
- `nestjs-i18n`: Internationalization support
- `@nestjs/swagger`: API documentation

## Note

This API is designed for **read-only operations** and **management functions**. Withdraw email jobs are typically created automatically by the system when withdraws occur, and this API provides monitoring and management capabilities for those jobs. 