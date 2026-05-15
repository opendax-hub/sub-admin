# Withdraw Email Jobs Management Page

This page provides comprehensive management functionality for withdraw email jobs in the wallet system.

## Features

### 📊 Dashboard Statistics
- **Total Jobs**: Shows the total number of withdraw email jobs
- **Pending**: Number of jobs with pending status
- **Sent**: Number of successfully sent jobs
- **Failed**: Number of failed jobs

### 🔍 Advanced Filtering
- **Search**: Search by withdraw history ID, member ID, or currency
- **Status Filter**: Filter by email status (pending, sent, failed)
- **Date Range**: Filter by creation date range
- **Member ID**: Filter by specific member ID
- **Currency**: Filter by specific withdraw currency

### 📋 Data Table
- **Comprehensive Columns**: ID, Withdraw History ID, Member ID, Currency, Withdraw Amount, Fee Amount, Status, Retry Count, Last Attempt, Error Message, Created At
- **Status Indicators**: Color-coded tags for different statuses
- **Amount Display**: Formatted amounts with monospace font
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

- `GET /admin/wallet/withdraw-email-jobs/list` - Fetch jobs with filtering
- `GET /admin/wallet/withdraw-email-jobs/stats` - Get statistics
- `POST /admin/wallet/withdraw-email-jobs/retry-failed` - Retry failed jobs

## Components

### Main Page
- `WithdrawEmailJobsPage`: Main page component with table and filters

### Hooks
- `useFetchWithdrawEmailJobs`: Fetch jobs with filtering
- `useFetchWithdrawEmailJobsStats`: Fetch statistics
- `useRetryFailedWithdrawEmailJobs`: Retry failed jobs

## Usage

1. **Navigate to the page**: Go to Wallet Config > Withdraw Email Jobs
2. **View statistics**: Check the dashboard cards for overview
3. **Filter data**: Use the filter controls to narrow down results
4. **Search**: Use the search box to find specific jobs
5. **Retry failed jobs**: Use the retry button to retry all failed jobs

## Data Structure

Each withdraw email job contains:
- **ID**: Unique identifier
- **Withdraw History ID**: Associated withdraw history transaction ID
- **Member ID**: User who made the withdraw
- **Withdraw Currency**: Currency of the withdraw
- **Withdraw Amount**: Withdraw amount
- **Fee Amount**: Fee amount (displayed in red)
- **Status**: pending, sent, or failed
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

## Key Differences from Deposit Email Jobs

- **Withdraw History ID**: Instead of deposit ID
- **Fee Amount**: Additional column for fee amount
- **Currency Field**: Uses `withdraw_currency` instead of `currency_id`
- **Status Field**: Uses `status` instead of `email_status`
- **API Endpoints**: Different base URL and parameter names 