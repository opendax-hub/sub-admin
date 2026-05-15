export type listingStatus = 'pending' | 'completed' | 'process' | 'cancel' | 'default';
export type paymentStatus = 'pending' | 'completed' | 'failed' | 'default';

export interface IListing {
  id: number;
  uid: string;
  memberId: string;
  name: string;
  ticker: string;
  blockchainType: {
    name: string;
    fee: number;
  };
  website: string;
  github: string;
  blockExplorer: string;
  note: string | null;
  logoUrl: string;
  contact: {
    type: 'Email' | 'Telegram' | 'Discord';
    value: string;
  };
  listed: {
    list: string[];
    fee: number;
  };
  listDate: string;
  status: listingStatus; 
  paymentStatus: paymentStatus;
  createdAt: string;
}
