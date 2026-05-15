import { API } from 'api';
import { useQuery } from 'react-query';
import { IBotConfig } from '@/hooks/pre-sale/types/bot';
import { config } from '../config';
import { GET_BOT_CONFIGS } from '../constants';

// Fetch all bot configurations for a specific project
export const useGetBotConfigs = (projectId: number) => {
  return useQuery<IBotConfig>([GET_BOT_CONFIGS, projectId], async () => {
    return await API.get(config)(`/admin/bots/${projectId}`);
  });
};
