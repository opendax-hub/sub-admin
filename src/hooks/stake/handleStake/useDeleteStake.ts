import { useMutation, useQueryClient } from 'react-query';
import { DELETE_STAKE, FETCH_STAKE_LIST } from '../constants';
import apiStake from '../apiStake';

export const useDeleteStake = () => {
  const queryClient = useQueryClient();
  const mutation = useMutation(
    [DELETE_STAKE],
    (stake_id: string) => deleteStake(stake_id),
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [FETCH_STAKE_LIST] });
      },
    }
  );
  return mutation;
};

export const deleteStake = (stake_id: string) => {
  return apiStake('delete')(`/stake/${stake_id}`);
};
