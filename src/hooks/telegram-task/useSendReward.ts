import { useMutation, useQueryClient } from 'react-query';
import apiTelegramTask from './telegramTaskApi';
import { LIST_WINNER, SEND_REWARD } from './constants';
import { SelectedWinner } from '@/views/telegram-task/WinnerList';

export function sendReward(
  body: SelectedWinner[],
) {
  return apiTelegramTask('post')(`admin/reward`, {winners: body});
}

export function useSendReward() {
  const queryClient = useQueryClient();
  const mutation = useMutation(
    SEND_REWARD,
    (body:  SelectedWinner[]) => {
      return sendReward(body);
    },
    {
      onSuccess() {
        queryClient.invalidateQueries({ queryKey: [LIST_WINNER] });
      },
    }
  );

  return mutation;
}
