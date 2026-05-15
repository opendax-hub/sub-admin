import React from 'react';
import { WithdrawStatus, WithdrawHistoryListParams } from '../../../../../hooks/wallet/withdraw-history';

interface FiltersPanelProps {
  showFilters: boolean;
  setShowFilters: (show: boolean) => void;
  filters: WithdrawHistoryListParams;
  onFilterChange: (key: keyof WithdrawHistoryListParams, value: string | number | undefined) => void;
  onClearFilters: () => void;
  selectedItems: string[];
  onBulkAction: (action: 'complete' | 'fail' | 'cancel') => void;
  onRefresh: () => void;
  isLoading: boolean;
  isUpdating: boolean;
}

const FiltersPanel: React.FC<FiltersPanelProps> = ({
  showFilters,
  setShowFilters,
  filters,
  onFilterChange,
  onClearFilters,
  selectedItems,
  onBulkAction,
  onRefresh,
  isLoading,
  isUpdating
}) => {
  return (
    <div className="bg-white rounded-lg shadow mb-6">
      <div className="p-6 border-b">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z" />
              </svg>
              Filters
            </button>
            {Object.keys(filters).length > 0 && (
              <button
                onClick={onClearFilters}
                className="px-3 py-1 text-sm text-red-600 hover:text-red-700"
              >
                Clear all
              </button>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            {selectedItems.length > 0 && (
              <>
                <span className="text-sm text-gray-600">
                  {selectedItems.length} selected
                </span>
                <button
                  onClick={() => onBulkAction('complete')}
                  disabled={isUpdating}
                  className="px-3 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
                >
                  Complete
                </button>
                <button
                  onClick={() => onBulkAction('fail')}
                  disabled={isUpdating}
                  className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
                >
                  Fail
                </button>
                <button
                  onClick={() => onBulkAction('cancel')}
                  disabled={isUpdating}
                  className="px-3 py-1 text-sm bg-gray-500 text-white rounded hover:bg-gray-600 disabled:opacity-50"
                >
                  Cancel
                </button>
              </>
            )}
            <button
              onClick={onRefresh}
              disabled={isLoading}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50"
            >
              Refresh
            </button>
          </div>
        </div>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="p-6 border-b bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
              <input
                type="text"
                value={filters.withdraw_currency || ''}
                onChange={(e) => onFilterChange('withdraw_currency', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., eth, btc"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Member ID</label>
              <input
                type="text"
                value={filters.member_id || ''}
                onChange={(e) => onFilterChange('member_id', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Member ID"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">UID</label>
              <input
                type="text"
                value={filters.uid || ''}
                onChange={(e) => onFilterChange('uid', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="UID"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={filters.status || ''}
                onChange={(e) => onFilterChange('status', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Status</option>
                <option value={WithdrawStatus.PENDING}>Pending</option>
                <option value={WithdrawStatus.PROCESSING}>Processing</option>
                <option value={WithdrawStatus.COMPLETED}>Completed</option>
                <option value={WithdrawStatus.FAILED}>Failed</option>
                <option value={WithdrawStatus.CANCELLED}>Cancelled</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
              <input
                type="date"
                value={filters.start_date || ''}
                onChange={(e) => onFilterChange('start_date', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
              <input
                type="date"
                value={filters.end_date || ''}
                onChange={(e) => onFilterChange('end_date', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FiltersPanel; 