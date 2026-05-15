# Deposit Email Jobs Management API

This module provides comprehensive API endpoints for viewing and managing deposit email jobs in the wallet system. It handles the monitoring and management of email notifications for deposit events.

## Features

- **Read Operations**: View and retrieve deposit email jobs with advanced filtering
- **Advanced Filtering**: Filter by member ID, currency ID, email status, and date ranges
- **Pagination**: Support for paginated results with configurable limits and offsets
- **Status Management**: Track email status (pending, sent, failed) with retry capabilities
- **Statistics**: Get comprehensive statistics about deposit email jobs
- **Retry Mechanism**: Retry failed email jobs with configurable limits
- **Validation**: Comprehensive input validation with internationalization support

## API Endpoints

### Base URL
```
/admin/wallet/deposit-email-jobs
```

### Endpoints

#### 1. List Deposit Email Jobs
- **GET** `/list`
- **Description**: Get all deposit email jobs with filtering and pagination
- **Query Parameters**:
  - `member_id` (optional): Filter by member ID
  - `currency_id` (optional): Filter by currency ID
  - `email_status` (optional): Filter by email status (pending, sent, failed)
  - `limit` (optional): Number of records to return (default: 10)
  - `offset` (optional): Number of records to skip (default: 0)
  - `created_from` (optional): Filter by created date from (ISO date string)
  - `created_to` (optional): Filter by created date to (ISO date string)

#### 2. Get Deposit Email Job by ID
- **GET** `/detail/:id`
- **Description**: Get a specific deposit email job by its ID
- **Path Parameters**:
  - `id`: Deposit email job ID

#### 3. Get Deposit Email Job by Deposit ID
- **GET** `/deposit/:depositId`
- **Description**: Get deposit email job by deposit ID
- **Path Parameters**:
  - `depositId`: Deposit ID

#### 4. Get Deposit Email Jobs by Member ID
- **GET** `/member/:memberId`
- **Description**: Get all deposit email jobs for a specific member
- **Path Parameters**:
  - `memberId`: Member ID
- **Query Parameters**:
  - `limit` (optional): Number of records to return (default: 10)
  - `offset` (optional): Number of records to skip (default: 0)

#### 5. Get Deposit Email Jobs by Status
- **GET** `/status/:status`
- **Description**: Get deposit email jobs by email status
- **Path Parameters**:
  - `status`: Email status (pending, sent, failed)
- **Query Parameters**:
  - `limit` (optional): Number of records to return (default: 10)
  - `offset` (optional): Number of records to skip (default: 0)

#### 6. Retry Failed Jobs
- **POST** `/retry-failed`
- **Description**: Retry failed deposit email jobs
- **Query Parameters**:
  - `limit` (optional): Number of failed jobs to retry (default: 10)

#### 7. Get Statistics
- **GET** `/stats`
- **Description**: Get comprehensive statistics about deposit email jobs
- **Returns**: Total count, pending count, sent count, failed count, and average retry count

#### 8. Check Deposit Email Job Existence
- **GET** `/check/:depositId`
- **Description**: Check if a deposit email job exists for a specific deposit ID
- **Path Parameters**:
  - `depositId`: Deposit ID

## Data Transfer Objects (DTOs)

### GetDepositEmailJobsDto
```typescript
{
  member_id?: string;          // Optional: Filter by member ID
  currency_id?: string;        // Optional: Filter by currency ID
  email_status?: 'pending' | 'sent' | 'failed';  // Optional: Filter by email status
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

### Get deposit email jobs with filtering
```bash
curl -X GET "http://localhost:3000/admin/wallet/deposit-email-jobs/list?member_id=987654321&email_status=pending&limit=20&offset=0"
```

### Get deposit email job by ID
```bash
curl -X GET "http://localhost:3000/admin/wallet/deposit-email-jobs/detail/123456789"
```

### Get deposit email jobs by member
```bash
curl -X GET "http://localhost:3000/admin/wallet/deposit-email-jobs/member/987654321?limit=10&offset=0"
```

### Get deposit email jobs by status
```bash
curl -X GET "http://localhost:3000/admin/wallet/deposit-email-jobs/status/failed?limit=50"
```

### Retry failed jobs
```bash
curl -X POST "http://localhost:3000/admin/wallet/deposit-email-jobs/retry-failed?limit=50"
```

### Get statistics
```bash
curl -X GET http://localhost:3000/admin/wallet/deposit-email-jobs/stats
```

### Check if deposit email job exists
```bash
curl -X GET "http://localhost:3000/admin/wallet/deposit-email-jobs/check/123456789"
```

## Database Schema

The module uses the `DepositEmailJobs` entity with the following structure:

- `id`: Primary key (bigint)
- `depositId`: Deposit ID (bigint, unique)
- `memberId`: Member ID (bigint)
- `currencyId`: Currency ID (varchar)
- `amount`: Deposit amount (decimal)
- `address`: Deposit address (varchar, nullable)
- `emailStatus`: Email status enum (pending, sent, failed)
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

This API is designed for **read-only operations** and **management functions**. Deposit email jobs are typically created automatically by the system when deposits occur, and this API provides monitoring and management capabilities for those jobs. 