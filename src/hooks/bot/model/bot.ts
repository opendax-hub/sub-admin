import { ICurrency } from './currency';

export interface IBot {
  id: string;
  botsId: string;
  uid: string;
  state: string;
  createdAt: string;
  updatedAt: string;
  wallets?: BotWallet[];
}

export interface IBotWalletApiResponse {
  currencies: ICurrency[];
  botWallets: BotWallet[];
}

export interface BotWallet {
  botsId: string;
  currencyId: string;
  initialBalance: string;
  initialLocked: string;
  createdAt: string;
  updatedAt: string;
  currentBalance: string;
  currentLocked: string;
  initialTotal: string;
  currentTotal: string;
  currency?: ICurrency;
  totalStatus: 'increase' | 'decrease' | 'equal';
  active: boolean;
  isChangedTotal: boolean;
}
