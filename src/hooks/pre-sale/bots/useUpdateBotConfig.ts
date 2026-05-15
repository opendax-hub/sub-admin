import { API } from 'api';
import { useMutation, useQueryClient } from 'react-query';
import { config } from '../config';

interface IUpdateBotConfigPayload {
  numberBots: number;
  status: string;
}

export const useUpdateBotConfig = (configId: number) => {
  const queryClient = useQueryClient();
  return useMutation(
    async (payload: IUpdateBotConfigPayload) => {
      await API.patch(config)(`/admin/bots/${configId}`, payload);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('GET_BOT_CONFIGS');
      },
      onError: (error) => {
        console.error('Failed to update bot configuration:', error);
      },
    }
  );
};
