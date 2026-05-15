interface EmailCurrency {
  id: number;
  currencyId: string;
  allowDepositEmail: boolean;
  allowWithdrawEmail: boolean;
  createdAt: string;
  updatedAt: string;
}

interface CreateEmailCurrencyDto {
  currency_id: string;
  allow_deposit_email?: boolean;
  allow_withdraw_email?: boolean;
}

interface UpdateEmailCurrencyDto {
  id: number;
  currency_id?: string;
  allow_deposit_email?: boolean;
  allow_withdraw_email?: boolean;
}

interface DeleteEmailCurrencyDto {
  id: number;
} 