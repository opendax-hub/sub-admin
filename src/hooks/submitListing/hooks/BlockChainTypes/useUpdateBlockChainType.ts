import { useMutation } from 'react-query';
import { API } from '@/api';
import { config } from '../../config';
import { IBlockchainType } from '../../models/BlockChainType';

export const updateBlockChainType = (blockchainType:  Partial<IBlockchainType>) => {
    return API.patch(config)(`/admin/listing/updateBlockchainType/${blockchainType.id}`, blockchainType);
};

export const useUpdateBlockChainType = () => {
    const mutation = useMutation(updateBlockChainType, {
        retry: 2,
    });
    return mutation;
};
