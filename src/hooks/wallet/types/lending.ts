export interface Lending {
  id: number;
  name: string;
  description: string;
  currencyId: string;
  startTime: string;
  endTime: string;
  active: number;
  refLink?: string;
  totalAmount: string;
  capAmount: string;
  minAmount: string;
  capAmountPerUser: string;
}

export interface DepositLending {
  id: string;
  currencyId: string;
  lendingId: string;
  priority: number;
  createdAt: string;
  updatedAt: string;
  active: number;
}

export interface createDepositLendingPayload {
  currency_id: string;
  lending_id: string;
  priority: number;
}

export type updateDepositLendingBody = {
  lendingId?: string;
  priority?: number;
  active?: number;
};

export interface updateDepositLendingPayload {
  id: string;
  body: updateDepositLendingBody;
}

export interface deleteDepositLendingPayload {
  id: string;
}
