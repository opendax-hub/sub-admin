import { useQuery } from 'react-query';
import { API } from 'api'; 
import { config } from '../../config';
import { IAirdrop } from '../../model/airdrop';
import { SEARCH_AIRDROP } from '../../constants';

interface SearchAirdropProps {
  airdropTitle: string;
  enabled?: boolean;
}

export const searchAirdrop = ({
  airdropTitle,
}: SearchAirdropProps): Promise<IAirdrop[]> => {
  return API.get(config)(`admin/airdrop/search/${airdropTitle}`);
};

export const useSearchAirdrop = ({
  airdropTitle,
  enabled = true,
}: SearchAirdropProps) => {
  return useQuery<IAirdrop[]>(
    [SEARCH_AIRDROP, airdropTitle],
    () => searchAirdrop({ airdropTitle }),
    {
      refetchOnWindowFocus: true,
      retry: 3,
      enabled: enabled,
    }
  );
};

