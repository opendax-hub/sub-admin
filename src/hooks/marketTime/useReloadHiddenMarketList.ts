import { useMutation, useQueryClient } from 'react-query';
import { HIDDEN_MARKET_LIST, RELOAD_HIDDEN_MARKET_LIST } from './constant';
import apiMarketTime from './apiMarketTime';

export function reloadHiddenMarket() {
  return apiMarketTime('post')('admin/reload');
}

export function useReloadHiddenMarketList() {
  const queryClient = useQueryClient();
  const mutation = useMutation(
    RELOAD_HIDDEN_MARKET_LIST,
    () => {
      return reloadHiddenMarket();
    },
    {
      onSuccess() {
        queryClient.invalidateQueries({ queryKey: [HIDDEN_MARKET_LIST] });
      },
    }
  );

  return mutation;
}
