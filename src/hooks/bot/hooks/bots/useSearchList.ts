import { useQuery } from 'react-query';
import { SEARCH_BOT_BY_ID } from '../../constants';
import { API } from '@/api';
import { config } from '../../config';

interface SearchBotProps {
  id?: string;
  email?: string;
  enabled?: boolean;
}

export const searchBotInfo = ({ id, email }: SearchBotProps): Promise<any> => {
  const queryParams = id ? `uid=${id}` : email ? `email=${email}` : '';
  return API.get(config)(`bots-info/search?${queryParams}`);
};

export const useSearchBot = (params: SearchBotProps) => {
  const { enabled, id, email } = params;

  return useQuery(
    [SEARCH_BOT_BY_ID, enabled, id, email],
    () => searchBotInfo({ id, email }),
    {
      enabled: enabled,
      keepPreviousData: true,
    }
  );
};
