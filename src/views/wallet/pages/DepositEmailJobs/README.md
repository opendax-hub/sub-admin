# Deposit Email Jobs Management Page

This page provides comprehensive management functionality for deposit email jobs in the wallet system.

## Features

### 📊 Dashboard Statistics
- **Total Jobs**: Shows the total number of deposit email jobs
- **Pending**: Number of jobs with pending status
- **Sent**: Number of successfully sent jobs
- **Failed**: Number of failed jobs

### 🔍 Advanced Filtering
- **Search**: Search by deposit ID, member ID, or currency ID
- **Status Filter**: Filter by email status (pending, sent, failed)
- **Date Range**: Filter by creation date range
- **Member ID**: Filter by specific member ID
- **Currency ID**: Filter by specific currency

### 📋 Data Table
- **Comprehensive Columns**: ID, Deposit ID, Member ID, Currency, Amount, Address, Status, Retry Count, Last Attempt, Error Message, Created At
- **Status Indicators**: Color-coded tags for different statuses
- **Address Truncation**: Long addresses are truncated with tooltips
- **Error Display**: Error messages are truncated with full text in tooltips
- **Responsive Design**: Horizontal scrolling for wide tables

### ⚡ Actions
- **Retry Failed**: Retry all failed jobs

### 🔄 Real-time Updates
- **Auto-refresh**: Data updates automatically after actions
- **Loading States**: Loading indicators during API calls
- **Success/Error Notifications**: Toast notifications for all actions

## API Integration

The page integrates with the following API endpoints:

- `GET /admin/wallet/deposit-email-jobs/list` - Fetch jobs with filtering
- `GET /admin/wallet/deposit-email-jobs/stats` - Get statistics
- `POST /admin/wallet/deposit-email-jobs/retry-failed` - Retry failed jobs

## Components

### Main Page
- `DepositEmailJobsPage`: Main page component with table and filters



### Hooks
- `useFetchDepositEmailJobs`: Fetch jobs with filtering
- `useFetchDepositEmailJobsStats`: Fetch statistics
- `useRetryFailedDepositEmailJobs`: Retry failed jobs

## Usage

1. **Navigate to the page**: Go to Wallet Config > Deposit Email Jobs
2. **View statistics**: Check the dashboard cards for overview
3. **Filter data**: Use the filter controls to narrow down results
4. **Search**: Use the search box to find specific jobs
5. **Retry failed jobs**: Use the retry button to retry all failed jobs

## Data Structure

Each deposit email job contains:
- **ID**: Unique identifier
- **Deposit ID**: Associated deposit transaction ID
- **Member ID**: User who made the deposit
- **Currency ID**: Currency of the deposit
- **Amount**: Deposit amount
- **Address**: Deposit address (optional)
- **Email Status**: pending, sent, or failed
- **Retry Count**: Number of retry attempts
- **Last Attempt**: Timestamp of last attempt
- **Error Message**: Error details if failed
- **Created At**: Job creation timestamp
- **Updated At**: Last update timestamp

## Error Handling

- **API Errors**: Displayed as warning notifications
- **Validation Errors**: Form validation with clear messages
- **Network Errors**: Graceful fallbacks with retry options
- **User Confirmation**: Confirmation dialogs for destructive actions

## Performance

- **Pagination**: Server-side pagination for large datasets
- **Lazy Loading**: Components loaded on demand
- **Caching**: React Query for efficient data caching
- **Debounced Search**: Optimized search performance
- **Optimistic Updates**: Immediate UI feedback for actions 