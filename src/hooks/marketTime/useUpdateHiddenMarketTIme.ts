import { useMutation, useQueryClient } from 'react-query';
import { HIDDEN_MARKET_LIST, UPDATE_HIDDEN_MARKET_START_TIME } from './constant';
import apiMarketTime from './apiMarketTime';

export function updateHiddenMarket(
  body: { startTime: string,marketId: string },
) {
  return apiMarketTime('post')(`/admin/update/${body.marketId}`, {startTime: body.startTime});
}

export function useUpdateHiddenMarket() {
  const queryClient = useQueryClient();
  const mutation = useMutation(
    UPDATE_HIDDEN_MARKET_START_TIME,
    (body: { startTime: string,marketId: string  }) => {
      return updateHiddenMarket(body);
    },
    {
      onSuccess() {
        queryClient.invalidateQueries({ queryKey: [HIDDEN_MARKET_LIST] });
      },
    }
  );

  return mutation;
}
