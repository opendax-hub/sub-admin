import { useMutation, useQuery, useQueryClient } from 'react-query';
import apiStake from '@/hooks/stake/apiStake';

export interface AdminStake {
  id: string;
  memberId: string;
  uid: string;
  productId: string;
  lockDays: number;
  aprBase: string;
  currencyId: string;
  amount: string;
  amount_current?: string;
  status: 'pending' | 'staked' | 'matured' | 'redeemed' | 'canceled';
  startedAt: string;
  unlockAt: string;
  idempotencyKey: string | null;
  createdAt: string;
  updatedAt: string;
  stakeEvents: any[];
  product: {
    id: string;
    code: string;
    hostUid: string;
    poolSize: number;
    currencyId: string;
    kind: string;
    lockDays: number;
    aprBase: number;
    minAmount: number;
    maxAmount: number;
    status: string;
    isLocked: boolean;
    createdAt: string;
    updatedAt: string;
  };
}

export const useAdminStakes = (limit: number = 50) => {
  return useQuery<AdminStake[]>(
    ['adminStakes', limit],
    async () => {
      const res = await apiStake('get')(`/admin/stakes?limit=${limit}`);
      return res as AdminStake[];
    }
  );
};

export const useGetAdminStake = (id?: string) => {
  return useQuery<AdminStake | undefined>(
    ['adminStake', id],
    async () => {
      if (!id) return undefined;
      const res = await apiStake('get')(`/admin/stakes/${id}`);
      return res as AdminStake;
    },
    { enabled: Boolean(id) }
  );
};
