import { useMutation, useQuery, useQueryClient } from 'react-query';
import apiStake from '@/hooks/stake/apiStake';

export interface AdminUnstakeRequest {
  id: string;
  stakeId: string;
  uid: string;
  currencyId: string;
  amount: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  completedAt?: string;
}

export const useAdminUnstakeRequests = (page: number = 1, limit: number = 50) => {
  return useQuery<{ data: AdminUnstakeRequest[]; total?: number }>(
    ['adminUnstake', page, limit],
    async () => {
      const res = await apiStake('get')(`/admin/unstake?page=${page}&limit=${limit}`);
      return res as { data: AdminUnstakeRequest[]; total?: number };
    }
  );
};

export const useApproveUnstake = () => {
  const qc = useQueryClient();
  return useMutation(
    async (body: { requestId: string; penaltyApplied?: string }) =>
      apiStake('post')('/admin/unstake/approve', body),
    {
      onSuccess: () => qc.invalidateQueries({ queryKey: ['adminUnstake'] }),
    }
  );
};

export const useRejectUnstake = () => {
  const qc = useQueryClient();
  return useMutation(
    async (body: { requestId: string; reason: string }) =>
      apiStake('post')('/admin/unstake/reject', body),
    {
      onSuccess: () => qc.invalidateQueries({ queryKey: ['adminUnstake'] }),
    }
  );
};


