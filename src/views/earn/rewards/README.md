# Rewards Admin Management

This module provides comprehensive admin functionality for managing and analyzing user rewards in the earn system.

## Features

### 1. Rewards List Management
- **Pagination**: Browse through rewards with configurable page size
- **Filtering**: Filter rewards by:
  - User ID (UID)
  - Currency ID
  - Product Type (flexible/locked)
  - Language (en, ko, ru, zh)
- **Search**: Real-time search and filtering capabilities
- **Refresh**: Manual refresh to get latest data

### 2. Reward Details
- **Detailed View**: View complete reward information including:
  - Reward ID and Member ID
  - User ID and Currency
  - Amount in original currency and USDT equivalent
  - Product type and timestamps
- **Modal Display**: Clean modal interface for detailed information

### 3. Analytics Dashboard
- **User Analytics**: Analyze rewards for specific users
- **Total Rewards**: View total rewards (all time and date range)
- **Currency Breakdown**: See all currencies used by a user
- **Date Range Analysis**: Filter analytics by specific date ranges
- **Real-time Data**: Live data with cache status indicators

### 4. Data Visualization
- **Statistics Cards**: Key metrics displayed prominently
- **Currency Icons**: Visual currency representation
- **Status Tags**: Color-coded product type indicators
- **Responsive Design**: Mobile-friendly interface

## API Integration

The module integrates with the following API endpoints:

- `GET /admin/rewards` - List rewards with filtering
- `GET /admin/rewards/{id}` - Get reward details
- `GET /admin/rewards/analytics/total` - Get total rewards for user
- `GET /admin/rewards/analytics/total-range` - Get total rewards in date range
- `GET /admin/rewards/analytics/currencies` - Get user currencies

## Usage

1. **Navigate** to the Rewards section in the Earn Management menu
2. **Filter** rewards using the search form
3. **View Details** by clicking the eye icon on any reward
4. **Analyze** user data by clicking the analytics icon
5. **Export** or **Refresh** data as needed

## Technical Details

- Built with React and TypeScript
- Uses Ant Design components for UI
- Integrates with React Query for data fetching
- Follows the existing project patterns and conventions
- Responsive design with Tailwind CSS
- Moment.js for date formatting
