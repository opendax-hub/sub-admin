import React, { useState } from 'react';
import {
  useFetchAllWithdrawHistory,
  useFetchWithdrawHistoryById,
  useFetchWithdrawHistoryByMember,
  useFetchWithdrawHistoryByCurrency,
  useFetchWithdrawHistoryByStatus,
  useFetchWithdrawHistoryStats,
  useUpdateWithdrawHistory,
  WithdrawStatus,
  WithdrawHistoryListParams
} from './index';

// Example component showing how to use all withdraw history hooks
const WithdrawHistoryExample: React.FC = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [filters, setFilters] = useState<WithdrawHistoryListParams>({});
  const [selectedId, setSelectedId] = useState<string>('');
  const [memberId, setMemberId] = useState<string>('');
  const [currency, setCurrency] = useState<string>('');
  const [status, setStatus] = useState<WithdrawStatus>(WithdrawStatus.PENDING);

  // Fetch all withdraw history with filters
  const {
    data: allHistory,
    isLoading: isLoadingAll,
    error: errorAll
  } = useFetchAllWithdrawHistory({
    page,
    limit,
    ...filters
  });

  // Fetch specific withdraw history by ID
  const {
    data: historyById,
    isLoading: isLoadingById,
    error: errorById
  } = useFetchWithdrawHistoryById(selectedId, !!selectedId);

  // Fetch withdraw history by member
  const {
    data: historyByMember,
    isLoading: isLoadingByMember,
    error: errorByMember
  } = useFetchWithdrawHistoryByMember(memberId, { page, limit }, !!memberId);

  // Fetch withdraw history by currency
  const {
    data: historyByCurrency,
    isLoading: isLoadingByCurrency,
    error: errorByCurrency
  } = useFetchWithdrawHistoryByCurrency(currency, { page, limit }, !!currency);

  // Fetch withdraw history by status
  const {
    data: historyByStatus,
    isLoading: isLoadingByStatus,
    error: errorByStatus
  } = useFetchWithdrawHistoryByStatus(status, { page, limit });

  // Fetch statistics
  const {
    data: stats,
    isLoading: isLoadingStats,
    error: errorStats
  } = useFetchWithdrawHistoryStats();

  // Update withdraw history mutation
  const updateMutation = useUpdateWithdrawHistory();

  const handleUpdateStatus = (id: string, newStatus: WithdrawStatus) => {
    updateMutation.mutate({
      id,
      status: newStatus
    });
  };

  const handleUpdateWithFailure = (id: string, failureReason: string) => {
    updateMutation.mutate({
      id,
      status: WithdrawStatus.FAILED,
      failure_reason: failureReason
    });
  };

  const handleUpdateCompleted = (id: string, peatioWithdrawId: string) => {
    updateMutation.mutate({
      id,
      status: WithdrawStatus.COMPLETED,
      peatio_withdraw_id: peatioWithdrawId
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Withdraw History Management</h1>

      {/* Statistics Dashboard */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Statistics</h2>
        {isLoadingStats ? (
          <div>Loading statistics...</div>
        ) : errorStats ? (
          <div className="text-red-500">Error loading statistics</div>
        ) : (
          <div className="grid grid-cols-6 gap-4">
            <div className="bg-blue-100 p-4 rounded">
              <div className="text-2xl font-bold">{stats?.data.total || 0}</div>
              <div className="text-sm text-gray-600">Total</div>
            </div>
            <div className="bg-yellow-100 p-4 rounded">
              <div className="text-2xl font-bold">{stats?.data.pending || 0}</div>
              <div className="text-sm text-gray-600">Pending</div>
            </div>
            <div className="bg-orange-100 p-4 rounded">
              <div className="text-2xl font-bold">{stats?.data.processing || 0}</div>
              <div className="text-sm text-gray-600">Processing</div>
            </div>
            <div className="bg-green-100 p-4 rounded">
              <div className="text-2xl font-bold">{stats?.data.completed || 0}</div>
              <div className="text-sm text-gray-600">Completed</div>
            </div>
            <div className="bg-red-100 p-4 rounded">
              <div className="text-2xl font-bold">{stats?.data.failed || 0}</div>
              <div className="text-sm text-gray-600">Failed</div>
            </div>
            <div className="bg-gray-100 p-4 rounded">
              <div className="text-2xl font-bold">{stats?.data.cancelled || 0}</div>
              <div className="text-sm text-gray-600">Cancelled</div>
            </div>
          </div>
        )}
      </div>

      {/* All Withdraw History */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">All Withdraw History</h2>
        {isLoadingAll ? (
          <div>Loading...</div>
        ) : errorAll ? (
          <div className="text-red-500">Error loading data</div>
        ) : (
          <div>
            <div className="overflow-x-auto">
              <table className="min-w-full border">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="p-2 border">ID</th>
                    <th className="p-2 border">Member ID</th>
                    <th className="p-2 border">Currency</th>
                    <th className="p-2 border">Amount</th>
                    <th className="p-2 border">Status</th>
                    <th className="p-2 border">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {allHistory?.data.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="p-2 border">{item.id}</td>
                      <td className="p-2 border">{item.memberId}</td>
                      <td className="p-2 border">{item.withdrawCurrency}</td>
                      <td className="p-2 border">{item.withdrawAmount}</td>
                      <td className="p-2 border">
                        <span className={`px-2 py-1 rounded text-xs ${
                          item.status === WithdrawStatus.COMPLETED ? 'bg-green-100 text-green-800' :
                          item.status === WithdrawStatus.FAILED ? 'bg-red-100 text-red-800' :
                          item.status === WithdrawStatus.PENDING ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="p-2 border">
                        <button
                          onClick={() => handleUpdateStatus(item.id, WithdrawStatus.COMPLETED)}
                          disabled={updateMutation.isLoading}
                          className="bg-green-500 text-white px-2 py-1 rounded text-xs mr-1"
                        >
                          Complete
                        </button>
                        <button
                          onClick={() => handleUpdateStatus(item.id, WithdrawStatus.FAILED)}
                          disabled={updateMutation.isLoading}
                          className="bg-red-500 text-white px-2 py-1 rounded text-xs"
                        >
                          Fail
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WithdrawHistoryExample; 