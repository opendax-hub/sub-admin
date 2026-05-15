import { useMutation } from 'react-query';
import { API } from '@/api';
import { config } from '../../config';

export const deleteBlockChainType = (id: string) => {
    return API.delete(config)(`/admin/listing/deleteBlockchainType/${id}`);
};

export const useDeleteBlockChainType = () => {
    const mutation = useMutation(deleteBlockChainType, {
        retry: 2,
    });
    return mutation;
};
