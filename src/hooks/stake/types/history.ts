import { Reward } from './rewards';
export type history = {
  id: number;
  member_id: number;
  stake_id: number;
  reward_id: number;
  amount: number;
  lockup_date: Date;
  release_date: Date;
  status: boolean;
  reward: Reward;
};

export type historyInfo = history & {
  uid: number;
  email: string;
  finish_amount: number;
};
