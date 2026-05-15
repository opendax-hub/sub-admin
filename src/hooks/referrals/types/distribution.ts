export interface DistributionStatistic {
  date: string;
  currency_distribution: CurrencyDistribution[];
  distributions: Distribution_History[];
}

export interface CurrencyDistribution {
  currency_id: string;
  currency_url: string;
  amount: number;
  status: string;
}

export interface Distribution_History {
  id: number;
  main_uid: string;
  referral_uid: string;
  reward_balance: string;
  currency_id: string;
  currency_url: string;
  status: string;
  created_at: string;
  created_distance: string;
}
