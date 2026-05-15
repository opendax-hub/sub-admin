# Email Currencies Module

This module provides comprehensive management of email currency settings for deposit and withdraw notifications.

## Overview

The Email Currencies module allows administrators to configure which currencies should send email notifications for deposit and withdraw activities. This helps in managing user notifications and reducing unnecessary emails.

## Features

- **Create Email Currency**: Add new email currency configurations
- **Update Email Currency**: Modify existing email currency settings
- **Delete Email Currency**: Remove email currency configurations
- **List All Email Currencies**: Get all email currency configurations
- **Get by ID**: Retrieve specific email currency by ID
- **Get by Currency ID**: Retrieve email currency by currency identifier
- **Filter by Deposit Email**: Get currencies with deposit email enabled/disabled
- **Filter by Withdraw Email**: Get currencies with withdraw email enabled/disabled
- **Check Existence**: Verify if email currency exists for a specific currency

## API Endpoints

### Base URL
```
/admin/wallet/email-currencies
```

### Endpoints

#### GET `/list`
Get all email currencies
- **Response**: Array of email currency objects

#### GET `/detail/:id`
Get email currency by ID
- **Parameters**: `id` (number) - Email currency ID
- **Response**: Email currency object or 404 if not found

#### GET `/currency/:currencyId`
Get email currency by currency ID
- **Parameters**: `currencyId` (string) - Currency identifier
- **Response**: Email currency object or null

#### GET `/deposit-enabled`
Get email currencies with deposit email enabled
- **Query Parameters**: `enabled` (boolean, optional) - Filter by enabled status
- **Response**: Array of email currency objects

#### GET `/withdraw-enabled`
Get email currencies with withdraw email enabled
- **Query Parameters**: `enabled` (boolean, optional) - Filter by enabled status
- **Response**: Array of email currency objects

#### POST `/create`
Create new email currency
- **Body**: CreateEmailCurrencyDto
- **Response**: Created email currency object

#### PUT `/update`
Update existing email currency
- **Body**: UpdateEmailCurrencyDto
- **Response**: Updated email currency object

#### DELETE `/delete`
Delete email currency
- **Body**: DeleteEmailCurrencyDto
- **Response**: Success message

#### GET `/check/:currencyId`
Check if email currency exists for currency ID
- **Parameters**: `currencyId` (string) - Currency identifier
- **Response**: Object with existence status and email currency data

## Data Transfer Objects (DTOs)

### CreateEmailCurrencyDto
```typescript
{
  currency_id: string;           // Required: Currency identifier
  allow_deposit_email?: boolean; // Optional: Enable deposit emails (default: false)
  allow_withdraw_email?: boolean; // Optional: Enable withdraw emails (default: false)
}
```

### UpdateEmailCurrencyDto
```typescript
{
  id: number;                    // Required: Email currency ID
  currency_id?: string;          // Optional: Currency identifier
  allow_deposit_email?: boolean; // Optional: Enable deposit emails
  allow_withdraw_email?: boolean; // Optional: Enable withdraw emails
}
```

### DeleteEmailCurrencyDto
```typescript
{
  id: number; // Required: Email currency ID to delete
}
```

## Database Entity

### EmailCurrencies
```typescript
{
  id: string;                    // Primary key (bigint)
  currencyId: string;            // Currency identifier (unique)
  allowDepositEmail: boolean;    // Allow deposit email notifications
  allowWithdrawEmail: boolean;   // Allow withdraw email notifications
  createdAt: Date;              // Creation timestamp
  updatedAt: Date;              // Last update timestamp
}
```

## Usage Examples

### Create Email Currency
```bash
curl -X POST /admin/wallet/email-currencies/create \
  -H "Content-Type: application/json" \
  -d '{
    "currency_id": "eth",
    "allow_deposit_email": true,
    "allow_withdraw_email": false
  }'
```

### Update Email Currency
```bash
curl -X PUT /admin/wallet/email-currencies/update \
  -H "Content-Type: application/json" \
  -d '{
    "id": 1,
    "allow_deposit_email": false,
    "allow_withdraw_email": true
  }'
```

### Delete Email Currency
```bash
curl -X DELETE /admin/wallet/email-currencies/delete \
  -H "Content-Type: application/json" \
  -d '{
    "id": 1
  }'
```

## Error Handling

The module includes comprehensive error handling for:
- Validation errors (400 Bad Request)
- Not found errors (404 Not Found)
- Duplicate currency errors (400 Bad Request)
- Database errors (500 Internal Server Error)

## Validation

All endpoints include validation using class-validator and nestjs-i18n for internationalization support.

## Logging

All operations are logged using NestJS Logger for debugging and monitoring purposes. 