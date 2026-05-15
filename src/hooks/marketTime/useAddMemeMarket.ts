import { useMutation, useQueryClient } from 'react-query';
import apiMarketTime from './apiMarketTime';
import { ADD_MEME_MARKET_LIST, MEME_MARKET_LIST } from './constant';
import { notification } from 'antd';

export function addMemeMarket(body: { markets: string[]}) {
  return apiMarketTime('post')('/admin/meme', body);
}

export function useAddMemeMarket() {
  const queryClient = useQueryClient();
  const mutation = useMutation(
    ADD_MEME_MARKET_LIST,
    (body: { markets: string[]}) => {
      return addMemeMarket(body);
    },
    {
      onSuccess() {
        notification.success({ message: 'Add successfully' });
        queryClient.invalidateQueries({ queryKey: [MEME_MARKET_LIST] });
      },
      onError() {
        notification.error({ message: 'Add failed' });
      },
    }
  );

  return mutation;
}
