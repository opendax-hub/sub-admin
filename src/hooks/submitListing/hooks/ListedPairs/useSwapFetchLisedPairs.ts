import { useMutation } from 'react-query';
import { API } from '@/api';
import { config } from '../../config';
import { SwapPosition } from '../../models/SwapPosition';

export const swapLisedPairs = (swapPosition: SwapPosition) => {
  return API.post(config)('admin/listing/swaplisedPairPositions', swapPosition);
};

export const useSwapLisedPairs = () => {
  const mutation = useMutation(swapLisedPairs, {
    retry: 2,
  });
  return mutation;
};
