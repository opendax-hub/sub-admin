import { atom } from 'recoil';

export const emailCurrenciesState = atom<EmailCurrency[]>({
  key: 'emailCurrenciesState',
  default: [],
}); 