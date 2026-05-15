import { API } from 'api';
import { useMutation, useQueryClient } from 'react-query';
import { config } from '../config';

interface ICreateBotConfigPayload {
  projectId: number;
  numberBots: number;
  maxUsdt: number;
  status: 'active' | 'paused' | 'stopped';
}

export const useCreateBotConfig = () => {
  const queryClient = useQueryClient();
  return useMutation(
    async (payload: ICreateBotConfigPayload) => {
      const response = await API.post(config)(`/admin/bots`, payload);
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('GET_BOT_CONFIGS');
      },
      onError: (error) => {
        console.error('Failed to create bot configuration:', error);
      },
    }
  );
};
