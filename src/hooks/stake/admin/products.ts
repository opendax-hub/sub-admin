import { useMutation, useQuery, useQueryClient } from 'react-query';
import apiStake from '@/hooks/stake/apiStake';

export interface AdminProduct {
  id: string
  code: string
  currencyId: string
  kind: string
  hostUid: string
  hostId: number
  poolSize: string
  poolFilled: string
  lockDays: number
  aprBase: number
  isLocked: number
  minAmount: number
  maxAmount: number
  status: string
  metadata: any
  tablePosition: number;
  createdAt: string
  updatedAt: string
}

export const useAdminProducts = (enabled: boolean = true) => {
  return useQuery<AdminProduct[]>(
    ['adminProducts'],
    async () => {
      const res = await apiStake('get')('/admin/products');
      return res as AdminProduct[];
    },
    { enabled }
  );
};

export const useGetAdminProduct = (id?: string) => {
  return useQuery<AdminProduct | undefined>(
    ['adminProduct', id],
    async () => {
      if (!id) return undefined;
      const res = await apiStake('get')(`/admin/products/${id}`);
      return res as AdminProduct;
    },
    { enabled: Boolean(id) }
  );
};

export const useCreateAdminProduct = () => {
  const qc = useQueryClient();
  return useMutation(
    async (body: Partial<AdminProduct>) =>
      apiStake('post')('/admin/products', body),
    {
      onSuccess: () => qc.invalidateQueries({ queryKey: ['adminProducts'] }),
    }
  );
};

export const useUpdateAdminProduct = () => {
  const qc = useQueryClient();
  return useMutation(
    async (params: { id: string; body: Partial<AdminProduct> }) =>
      apiStake('patch')(`/admin/products/${params.id}`, params.body),
    {
      onSuccess: () => qc.invalidateQueries({ queryKey: ['adminProducts'] }),
    }
  );
};

export const useLockAdminProduct = () => {
  const qc = useQueryClient();
  return useMutation(
    async (params: {
      id: string;
      body: { isLocked: boolean; lockReason?: string; lockedUntil?: string };
    }) => apiStake('patch')(`/admin/products/${params.id}/lock`, params.body),
    {
      onSuccess: () => qc.invalidateQueries({ queryKey: ['adminProducts'] }),
    }
  );
};


