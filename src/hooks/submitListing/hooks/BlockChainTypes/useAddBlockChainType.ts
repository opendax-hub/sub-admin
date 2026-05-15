import { useMutation } from 'react-query';
import { API } from '@/api';
import { config } from '../../config';
import { IBlockchainType } from '../../models/BlockChainType';


export const createBlockChainType = (blockchainType: IBlockchainType) => {
    return API.post(config)('/admin/listing/createBlockchainType', blockchainType);
};

export const useCreateBlockChainType = () => {
    const mutation = useMutation(createBlockChainType, {
        retry: 2,
    });
    return mutation;
};
