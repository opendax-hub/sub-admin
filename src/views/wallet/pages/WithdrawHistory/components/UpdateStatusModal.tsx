import React from 'react';
import { WithdrawStatus } from '../../../../../hooks/wallet/withdraw-history';

interface UpdateStatusModalProps {
  isOpen: boolean;
  itemId: string | null;
  currentStatus: WithdrawStatus | null;
  onClose: () => void;
  onUpdate: (itemId: string, newStatus: WithdrawStatus, failureReason?: string) => void;
  isLoading: boolean;
}

const UpdateStatusModal: React.FC<UpdateStatusModalProps> = ({
  isOpen,
  itemId,
  currentStatus,
  onClose,
  onUpdate,
  isLoading
}) => {
  if (!isOpen || !itemId) return null;

  const handleSubmit = () => {
    const statusSelect = document.getElementById('status-select') as HTMLSelectElement;
    const peatioId = (document.getElementById('peatio-id') as HTMLInputElement)?.value;
    const failureReason = (document.getElementById('failure-reason') as HTMLTextAreaElement)?.value;
    
    const newStatus = statusSelect.value as WithdrawStatus;
    onUpdate(itemId, newStatus, failureReason);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Update Withdraw Status</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">New Status</label>
            <select
              id="status-select"
              defaultValue={currentStatus || WithdrawStatus.PENDING}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value={WithdrawStatus.PENDING}>Pending</option>
              <option value={WithdrawStatus.PROCESSING}>Processing</option>
              <option value={WithdrawStatus.COMPLETED}>Completed</option>
              <option value={WithdrawStatus.FAILED}>Failed</option>
              <option value={WithdrawStatus.CANCELLED}>Cancelled</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Peatio Withdraw ID (for completed)</label>
            <input
              type="text"
              id="peatio-id"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter Peatio withdraw ID"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Failure Reason (for failed)</label>
            <textarea
              id="failure-reason"
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter failure reason"
            />
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50"
          >
            {isLoading ? 'Updating...' : 'Update'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateStatusModal; 