export interface WithdrawFee {
  id: number;
  currencyId: string;
  feeAmount: string;
  feeCurrency: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateWithdrawFeePayload {
  currency_id: string;
  fee_amount: number;
  fee_currency: string;
}

export interface UpdateWithdrawFeePayload {
  id: number;
  fee_amount?: number;
  fee_currency?: string;
}

export interface DeleteWithdrawFeePayload {
  id: number;
}

export interface CheckWithdrawFeePayload {
  currencyId: string;
  feeCurrency: string;
} 