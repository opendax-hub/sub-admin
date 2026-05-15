import React, { useState } from 'react';
import {
  useFetchAllWithdrawHistory,
  useFetchWithdrawHistoryStats,
  useUpdateWithdrawHistory,
  WithdrawStatus,
  WithdrawHistoryListParams
} from '../../../../hooks/wallet/withdraw-history';
import {
  StatisticsDashboard,
  FiltersPanel,
  WithdrawHistoryTable,
  UpdateStatusModal,
  Pagination
} from './components';

const WithdrawHistoryPage: React.FC = () => {
  // State management
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [filters, setFilters] = useState<WithdrawHistoryListParams>({});
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [updateModal, setUpdateModal] = useState<{
    isOpen: boolean;
    itemId: string | null;
    currentStatus: WithdrawStatus | null;
  }>({
    isOpen: false,
    itemId: null,
    currentStatus: null
  });

  // API hooks
  const {
    data: withdrawHistory,
    isLoading: isLoadingHistory,
    error: historyError,
    refetch: refetchHistory
  } = useFetchAllWithdrawHistory({
    page,
    limit,
    ...filters
  });

  const {
    data: stats,
    isLoading: isLoadingStats,
    error: statsError
  } = useFetchWithdrawHistoryStats();

  const updateMutation = useUpdateWithdrawHistory();

  // Computed values
  const totalPages = withdrawHistory?.pagination.totalPages || 1;
  const totalRecords = withdrawHistory?.pagination.total || 0;

  // Event handlers
  const handleFilterChange = (key: keyof WithdrawHistoryListParams, value: string | number | undefined) => {
    setFilters(prev => ({
      ...prev,
      [key]: value || undefined
    }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({});
    setPage(1);
  };

  const handleBulkAction = (action: 'complete' | 'fail' | 'cancel') => {
    if (selectedItems.length === 0) return;

    const statusMap = {
      complete: WithdrawStatus.COMPLETED,
      fail: WithdrawStatus.FAILED,
      cancel: WithdrawStatus.CANCELLED
    };

    selectedItems.forEach(itemId => {
      updateMutation.mutate({
        id: itemId,
        status: statusMap[action]
      });
    });

    setSelectedItems([]);
  };

  const handleUpdateStatus = (itemId: string, newStatus: WithdrawStatus, failureReason?: string) => {
    updateMutation.mutate({
      id: itemId,
      status: newStatus,
      ...(failureReason && { failure_reason: failureReason })
    });
    setUpdateModal({ isOpen: false, itemId: null, currentStatus: null });
  };

  const handleSelectAll = () => {
    if (selectedItems.length === withdrawHistory?.data.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(withdrawHistory?.data.map(item => item.id) || []);
    }
  };

  const handleSelectItem = (itemId: string) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleCloseUpdateModal = () => {
    setUpdateModal({ isOpen: false, itemId: null, currentStatus: null });
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Withdraw History Management</h1>
          <p className="text-gray-600">Manage and monitor all withdraw transactions</p>
        </div>

        {/* Statistics Dashboard */}
        <StatisticsDashboard
          stats={stats?.data}
          isLoading={isLoadingStats}
          error={statsError}
        />

        {/* Filters and Actions */}
        <FiltersPanel
          showFilters={showFilters}
          setShowFilters={setShowFilters}
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={clearFilters}
          selectedItems={selectedItems}
          onBulkAction={handleBulkAction}
          onRefresh={refetchHistory}
          isLoading={isLoadingHistory}
          isUpdating={updateMutation.isLoading}
        />

        {/* Data Table */}
        <WithdrawHistoryTable
          data={withdrawHistory?.data}
          isLoading={isLoadingHistory}
          error={historyError}
          totalRecords={totalRecords}
        />

        {/* Pagination */}
        {withdrawHistory?.data && withdrawHistory.data.length > 0 && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            totalRecords={totalRecords}
            limit={limit}
            onPageChange={setPage}
            onLimitChange={setLimit}
          />
        )}

        {/* Update Status Modal */}
        <UpdateStatusModal
          isOpen={updateModal.isOpen}
          itemId={updateModal.itemId}
          currentStatus={updateModal.currentStatus}
          onClose={handleCloseUpdateModal}
          onUpdate={handleUpdateStatus}
          isLoading={updateMutation.isLoading}
        />

        {/* Loading overlay for mutations */}
        {updateMutation.isLoading && (
          <div className="fixed inset-0 bg-black bg-opacity-25 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-center text-gray-600">Updating withdraw status...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WithdrawHistoryPage;
