import { useMutation, useQueryClient } from 'react-query';
import apiMarketTime from './apiMarketTime';
import { ADD_MEME_MARKET_LIST, MEME_MARKET_LIST } from './constant';
import { notification } from 'antd';

export function deleteMemeMarket(id: string) {
  return apiMarketTime('delete')(`/admin/meme/${id}`);
}

export function useDeleteMemeMarket() {
  const queryClient = useQueryClient();
  const mutation = useMutation(
    ADD_MEME_MARKET_LIST,
    (id: string) => {
      return deleteMemeMarket(id);
    },
    {
      onSuccess() {
        notification.success({ message: 'Delete successfully' });
        queryClient.invalidateQueries({ queryKey: [MEME_MARKET_LIST] });
      },
      onError() {
        notification.error({ message: 'Delete failed' });
      },
    }
  );

  return mutation;
}
