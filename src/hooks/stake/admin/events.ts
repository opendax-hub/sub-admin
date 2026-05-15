import { useQuery } from 'react-query';
import apiStake from '@/hooks/stake/apiStake';

export interface StakeEvent {
  id: string;
  stakeId: string;
  memberId: string;
  uid: string;
  productId: string;
  currencyId: string;
  eventType: 'deposit' | 'stake_confirmed' | 'reward_accrued' | 'reward_claimed' | 'redeem' | 'adjustment';
  amount: string;
  effectiveAt: string;
  notes: string | null;
  idempotencyKey: string;
  createdAt: string;
  product?: {
    id: string;
    code: string;
    hostUid: string;
    poolSize: string;
    currencyId: string;
    kind: string;
    lockDays: number;
    aprBase: string;
    minAmount: string;
    maxAmount: string;
    status: string;
    isLocked: boolean;
    createdAt: string;
    updatedAt: string;
  };
  stake?: {
    id: string;
    memberId: string;
    uid: string;
    productId: string;
    lockDays: number;
    aprBase: string;
    currencyId: string;
    amount: string;
    status: string;
    startedAt: string;
    unlockAt: string;
    idempotencyKey: string;
    createdAt: string;
    updatedAt: string;
  };
}

export const useAdminEvents = (limit: number = 100) =>
  useQuery<StakeEvent[]>(
    ['adminEvents', limit],
    async () => {
      const res = await apiStake('get')(`/admin/events?limit=${limit}`);
      return res as StakeEvent[];
    }
  );

export const useGetAdminEvent = (id?: string) =>
  useQuery<StakeEvent | undefined>(
    ['adminEvent', id],
    async () => {
      if (!id) return undefined;
      const res = await apiStake('get')(`/admin/events/${id}`);
      return res as StakeEvent;
    },
    { enabled: Boolean(id) }
  );
