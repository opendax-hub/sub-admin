export interface Analytics {
  totalParticipants: number;
  totalInvested: number;
  remainingTokens: number;
  totalInvestedPercentage: number;
}

export interface PaymentDetails {
  disabled?: number;
  methodId: number;
  createdAt: string;
  projectId: number;
  updatedAt: string;
  paymentIcon: string;
  paymentToken: string;
}

export interface BonusDetails {
  bonusId: number;
  createdAt: string;
  maxAmount: number;
  minAmount: number;
  projectId: number;
  updatedAt: string;
  fixedBonus: any;
  bonusPercentage: number;
}

export interface Transaction {
  transactionId: string;
  memberId: string;
  userId: string;
  projectId: number;
  paymentDetails: PaymentDetails;
  bonusDetails?: BonusDetails;
  amount: number;
  bonusReceived: number;
  totalTokensReceived: number;
  purchaseAmount: number;
  status: string;
  error?: string;
  isBot: number;
  transactionTime: string;
}

export interface PresaleAnalytics {
  analytics: Analytics;
  transactions: Transaction[];
}
