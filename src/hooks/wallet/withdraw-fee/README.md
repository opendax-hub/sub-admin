# Admin Withdraw Fee Management Module

This module provides administrative functionality to manage withdraw fees for different currencies.

## Features

- **List all withdraw fees** - Get all withdraw fee configurations
- **Get withdraw fee by ID** - Retrieve specific withdraw fee details
- **Get withdraw fees by currency** - Get all fees for a specific currency
- **Create withdraw fee** - Add new withdraw fee configuration
- **Update withdraw fee** - Modify existing withdraw fee settings
- **Delete withdraw fee** - Remove withdraw fee configuration
- **Check fee existence** - Verify if a fee exists for currency/fee currency combination

## API Endpoints

### Base URL: `/admin/wallet/withdraw-fee`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/list` | Get all withdraw fees |
| GET | `/detail/:id` | Get withdraw fee by ID |
| GET | `/currency/:currencyId` | Get withdraw fees by currency ID |
| POST | `/create` | Create new withdraw fee |
| PUT | `/update` | Update existing withdraw fee |
| DELETE | `/delete` | Delete withdraw fee |
| GET | `/check/:currencyId/:feeCurrency` | Check if fee exists for combination |

## Request/Response Examples

### Create Withdraw Fee
```json
POST /admin/wallet/withdraw-fee/create
{
  "currency_id": "eth",
  "fee_amount": 0.001,
  "fee_currency": "eth"
}
```

### Update Withdraw Fee
```json
PUT /admin/wallet/withdraw-fee/update
{
  "id": 1,
  "fee_amount": 0.002
}
```

### Delete Withdraw Fee
```json
DELETE /admin/wallet/withdraw-fee/delete
{
  "id": 1
}
```

## Data Structure

The withdraw fee entity contains:
- `id`: Primary key
- `currencyId`: Currency for which the fee applies
- `feeAmount`: Fee amount (decimal with 18 precision)
- `feeCurrency`: Currency in which the fee is charged
- `createdAt`: Creation timestamp
- `updatedAt`: Last update timestamp

## Validation Rules

- Currency IDs are automatically converted to lowercase
- Fee amounts must be positive numbers
- Unique constraint on currency_id + fee_currency combination
- All fields are validated using class-validator decorators

## Error Handling

The module includes comprehensive error handling for:
- Duplicate fee configurations
- Non-existent records
- Validation errors
- Database operation failures

## Logging

All operations are logged with appropriate log levels:
- Info: Successful operations
- Error: Failed operations with detailed error messages

## Dependencies

- TypeORM for database operations
- Class-validator for request validation
- NestJS decorators for API documentation
- Lodash for utility functions 