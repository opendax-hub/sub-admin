import { API } from 'api';
import { useMutation, useQueryClient } from 'react-query';
import { config } from '../config';
import { 
  UPDATE_WITHDRAW_HISTORY,
  FETCH_ALL_WITHDRAW_HISTORY,
  FETCH_WITHDRAW_HISTORY_BY_ID,
  FETCH_WITHDRAW_HISTORY_BY_MEMBER,
  FETCH_WITHDRAW_HISTORY_BY_CURRENCY,
  FETCH_WITHDRAW_HISTORY_BY_STATUS,
  FETCH_WITHDRAW_HISTORY_STATS
} from './constants';
import { UpdateWithdrawHistoryPayload, UpdateWithdrawHistoryResponse } from './types';

export const updateWithdrawHistory = async (payload: UpdateWithdrawHistoryPayload): Promise<UpdateWithdrawHistoryResponse> => {
  try {
    return await API.put(config)('/admin/wallet/withdraw-history/update', payload);
  } catch (error) {
    console.error('Error updating withdraw history:', error);
    throw error;
  }
};

export const useUpdateWithdrawHistory = () => {
  const queryClient = useQueryClient();

  return useMutation(
    (payload: UpdateWithdrawHistoryPayload) => updateWithdrawHistory(payload),
    {
      onSuccess: () => {
        // Invalidate and refetch related queries
        queryClient.invalidateQueries([FETCH_ALL_WITHDRAW_HISTORY]);
        queryClient.invalidateQueries([FETCH_WITHDRAW_HISTORY_BY_ID]);
        queryClient.invalidateQueries([FETCH_WITHDRAW_HISTORY_BY_MEMBER]);
        queryClient.invalidateQueries([FETCH_WITHDRAW_HISTORY_BY_CURRENCY]);
        queryClient.invalidateQueries([FETCH_WITHDRAW_HISTORY_BY_STATUS]);
        queryClient.invalidateQueries([FETCH_WITHDRAW_HISTORY_STATS]);
      },
      onError: (error) => {
        console.error('Mutation error:', error);
      }
    }
  );
}; 