import React from 'react';
import {
  useFetchAllWithdrawFees,
  useFetchWithdrawFeeById,
  useFetchWithdrawFeesByCurrency,
  useCreateWithdrawFee,
  useUpdateWithdrawFee,
  useDeleteWithdrawFee,
  useCheckWithdrawFeeExists,
  CreateWithdrawFeePayload,
  UpdateWithdrawFeePayload,
  DeleteWithdrawFeePayload,
} from './index';

// Example component showing how to use all withdraw fee hooks
const WithdrawFeeExample: React.FC = () => {
  // Fetch all withdraw fees
  const { data: allFees, isLoading: isLoadingAll, error: errorAll } = useFetchAllWithdrawFees();

  // Fetch specific withdraw fee by ID
  const { data: specificFee, isLoading: isLoadingSpecific } = useFetchWithdrawFeeById(1);

  // Fetch withdraw fees by currency
  const { data: currencyFees, isLoading: isLoadingCurrency } = useFetchWithdrawFeesByCurrency('eth');

  // Check if fee exists
  const { data: feeExists, isLoading: isLoadingCheck } = useCheckWithdrawFeeExists('eth', 'eth');

  // Create withdraw fee mutation
  const createWithdrawFeeMutation = useCreateWithdrawFee();

  // Update withdraw fee mutation
  const updateWithdrawFeeMutation = useUpdateWithdrawFee();

  // Delete withdraw fee mutation
  const deleteWithdrawFeeMutation = useDeleteWithdrawFee();

  const handleCreateFee = () => {
    const payload: CreateWithdrawFeePayload = {
      currency_id: 'eth',
      fee_amount: 0.001,
      fee_currency: 'eth',
    };

    createWithdrawFeeMutation.mutate(payload, {
      onSuccess: (data) => {
        console.log('Fee created successfully:', data);
      },
      onError: (error) => {
        console.error('Failed to create fee:', error);
      },
    });
  };

  const handleUpdateFee = () => {
    const payload: UpdateWithdrawFeePayload = {
      id: 1,
      fee_amount: 0.002,
    };

    updateWithdrawFeeMutation.mutate(payload, {
      onSuccess: (data) => {
        console.log('Fee updated successfully:', data);
      },
      onError: (error) => {
        console.error('Failed to update fee:', error);
      },
    });
  };

  const handleDeleteFee = () => {
    const payload: DeleteWithdrawFeePayload = {
      id: 1,
    };

    deleteWithdrawFeeMutation.mutate(payload, {
      onSuccess: (data) => {
        console.log('Fee deleted successfully:', data);
      },
      onError: (error) => {
        console.error('Failed to delete fee:', error);
      },
    });
  };

  if (isLoadingAll) {
    return <div>Loading all withdraw fees...</div>;
  }

  if (errorAll) {
    return <div>Error loading withdraw fees: {(errorAll as Error)?.message || 'Unknown error'}</div>;
  }

  return (
    <div>
      <h2>Withdraw Fee Management</h2>
      
      {/* Display all fees */}
      <div>
        <h3>All Withdraw Fees</h3>
        {allFees?.map((fee) => (
          <div key={fee.id}>
            ID: {fee.id}, Currency: {fee.currencyId}, Fee: {fee.feeAmount} {fee.feeCurrency}
          </div>
        ))}
      </div>

      {/* Display specific fee */}
      {specificFee && (
        <div>
          <h3>Specific Fee (ID: 1)</h3>
          <div>
            Currency: {specificFee.currencyId}, Fee: {specificFee.feeAmount} {specificFee.feeCurrency}
          </div>
        </div>
      )}

      {/* Display currency fees */}
      <div>
        <h3>ETH Withdraw Fees</h3>
        {currencyFees?.map((fee) => (
          <div key={fee.id}>
            Fee: {fee.feeAmount} {fee.feeCurrency}
          </div>
        ))}
      </div>

      {/* Display fee existence check */}
      <div>
        <h3>Fee Existence Check</h3>
        <div>ETH/ETH fee exists: {feeExists?.exists ? 'Yes' : 'No'}</div>
      </div>

      {/* Action buttons */}
      <div>
        <h3>Actions</h3>
        <button 
          onClick={handleCreateFee}
          disabled={createWithdrawFeeMutation.isLoading}
        >
          {createWithdrawFeeMutation.isLoading ? 'Creating...' : 'Create Fee'}
        </button>

        <button 
          onClick={handleUpdateFee}
          disabled={updateWithdrawFeeMutation.isLoading}
        >
          {updateWithdrawFeeMutation.isLoading ? 'Updating...' : 'Update Fee'}
        </button>

        <button 
          onClick={handleDeleteFee}
          disabled={deleteWithdrawFeeMutation.isLoading}
        >
          {deleteWithdrawFeeMutation.isLoading ? 'Deleting...' : 'Delete Fee'}
        </button>
      </div>
    </div>
  );
};

export default WithdrawFeeExample; 