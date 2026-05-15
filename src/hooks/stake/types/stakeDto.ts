import { Reward } from './rewards';

export type RewardBody = Partial<Reward>;
export type StakeBody = {
  info: {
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
  };
  rewards: RewardBody[];
};
