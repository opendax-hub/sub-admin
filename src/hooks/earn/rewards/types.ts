export interface IReward {
  _id: string;
  member_id: string;
  uid: string;
  currency_id: string;
  amount: string;
  usdt_amount: string;
  product_type: string;
  created_at: string;
  updated_at: string;
  duration: string;
}

export interface IRewardsResponse {
  data: IReward[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  cache: boolean;
}

export interface IRewardDetailResponse extends IReward {}

export interface IRewardsAnalyticsTotalResponse {
  totalAmount: number;
  cache: boolean;
}

export interface IRewardsAnalyticsTotalRangeResponse {
  totalAmount: number;
  cache: boolean;
}

export interface IRewardsAnalyticsCurrenciesResponse {
  _id: string;
}[]

export interface IGetRewardsParams {
  uid?: string;
  currency_id?: string;
  product_type?: string;
  language?: string;
  page?: number;
  limit?: number;
}

export interface IGetRewardsAnalyticsTotalParams {
  uid: string;
}

export interface IGetRewardsAnalyticsTotalRangeParams {
  uid: string;
  startDate: string;
  endDate: string;
  clearCache?: boolean;
}

export interface IGetRewardsAnalyticsCurrenciesParams {
  uid: string;
}
