import { useQuery } from 'react-query';
import { config } from '../../config';
import { API } from '@/api';
import { IListing } from '../../models/Listing';
import { FETCH_BLOCKCHAINTYPE, FETCH_LISTING } from '../../constants';
import { IBlockchainType } from '../../models/BlockChainType';


export const fetchBlockChainType = (): Promise<IBlockchainType[]> => {
  return API.get(config)(`admin/listing/blockchainType`);
};

export const useFetchBlockChainType = () => {
  return useQuery<IBlockchainType[]>(FETCH_BLOCKCHAINTYPE, fetchBlockChainType, {
    refetchOnWindowFocus: true,
    retry: 3,
  });
};
