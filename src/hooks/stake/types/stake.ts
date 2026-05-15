import { RewardBody } from './stakeDto';

export interface Stake {
  stake_id: number;
  staking_name: string;
  description?: string;
  currency_id: string;
  start_time: Date;
  end_time: Date;
  active: boolean;
  ref_link?: string;
  total_amount: number;
  cap_amount: number;
  min_amount: number;
  cap_amount_per_user: number;
  rewards: RewardBody[];
}
