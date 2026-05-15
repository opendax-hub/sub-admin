import React from 'react';
import { WithdrawStatus, WithdrawHistory } from '../../../../../hooks/wallet/withdraw-history';
import { formatDate } from '../../../../../helpers/formatDate';
import { formatDistanceToNow } from 'date-fns';

interface WithdrawHistoryTableProps {
  data: WithdrawHistory[] | undefined;
  isLoading: boolean;
  error: any;
  totalRecords: number;
}

const WithdrawHistoryTable: React.FC<WithdrawHistoryTableProps> = ({
  data,
  isLoading,
  error,
  totalRecords,
}) => {
  const getStatusColor = (status: WithdrawStatus) => {
    const colors = {
      [WithdrawStatus.PENDING]: 'bg-yellow-100 text-yellow-800',
      [WithdrawStatus.PROCESSING]: 'bg-blue-100 text-blue-800',
      [WithdrawStatus.COMPLETED]: 'bg-green-100 text-green-800',
      [WithdrawStatus.FAILED]: 'bg-red-100 text-red-800',
      [WithdrawStatus.CANCELLED]: 'bg-gray-100 text-gray-800'
    };
    return colors[status];
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow">
        <div className="p-8 text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading withdraw history...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow">
        <div className="p-8 text-center">
          <div className="text-red-600 mb-2">Error loading data</div>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow">
        <div className="p-8 text-center">
          <div className="text-gray-500">No withdraw history found</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900">
            Withdraw History ({totalRecords} records)
          </h3>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Member ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                UID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Withdraw Amount
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Fee Amount
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Created
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {item.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {item.memberId}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {item.uid}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <img src={item.withdrawCurrencyIcon} alt={item.withdrawCurrency} className="w-4 h-4" />
                  <span className="font-medium">{parseFloat(item.withdrawAmount)} {item.withdrawCurrency.toUpperCase()}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <img src={item.feeCurrencyIcon} alt={item.feeCurrency} className="w-4 h-4" />
                  <span className="font-medium">{parseFloat(item.feeAmount)} {item.feeCurrency.toUpperCase()}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.status)}`}>
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {formatDate(new Date(item.createdAt))} ({formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })})
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default WithdrawHistoryTable; 