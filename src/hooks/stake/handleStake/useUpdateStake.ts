import { useMutation, useQueryClient } from 'react-query';
import { GET_STAKE_BY_ID, UPDATE_STAKE } from '../constants';
import { Stake } from '../types/stake';
import apiStake from '../apiStake';

export const updateStake = (stake_id: string, body: Partial<Stake>) => {
  return apiStake('put')(`/stake/${stake_id}`, body);
};

export const useUpdateStake = () => {
  const queryClient = useQueryClient();
  const mutation = useMutation(
    [UPDATE_STAKE],
    (params: { stake_id: string; body: Partial<Stake> }) => {
      return updateStake(params.stake_id, params.body);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [GET_STAKE_BY_ID] });
      },
    }
  );
  return mutation;
};
