export interface ICurrency {
  id: string;
  name: string;
  description: any;
  homepage: any;
  blockchainKey: string;
  parentId: any;
  type: string;
  depositFee: string;
  minDepositAmount: string;
  minCollectionAmount: string;
  withdrawFee: string;
  minWithdrawAmount: string;
  withdrawLimit_24h: string;
  withdrawLimit_72h: string;
  position: number;
  visible: number;
  depositEnabled: number;
  withdrawalEnabled: number;
  baseFactor: string;
  precision: number;
  iconUrl: string;
  price: string;
  createdAt: string;
}
