import { useMutation } from 'react-query';
import { API } from '@/api';
import { config } from '../../config';
import { SwapPosition } from '../../models/SwapPosition';

export const swapBlockChainType = (swapPosition: SwapPosition) => {
  return API.post(config)('admin/listing/swapBlockchainTypePositions', swapPosition);
};

export const useSwapBlockChainType = () => {
  const mutation = useMutation(swapBlockChainType, {
    retry: 2,
  });
  return mutation;
};
