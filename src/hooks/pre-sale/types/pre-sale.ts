export interface SocialMetaJson {
  website_url: string
  whitepaper_url: string
}

export interface PaymentMethod {
  methodId: number
  projectId: number
  paymentToken: string
  paymentIcon: string
  createdAt: string
  updatedAt: string
  disabled: number
}

export interface CoinBonuse {
  bonusId: number
  projectId: number
  paymentMethodId: number
  minAmount: number
  maxAmount?: number
  bonusPercentage?: number
  fixedBonus?: number
  createdAt: string
  updatedAt: string
}

export interface PreSaleProject {
  projectId: number
  projectName: string
  tokenId: string
  tokenIcon: string
  description: string
  startTime: string
  endTime: string
  totalSupply: string
  pricePerToken: string
  socialMetaJson: SocialMetaJson
  status?: 'upcoming' | 'active' | 'completed';
  minBuy: number
  maxBuy: number
  createdAt: string
  updatedAt: string
  projectStatistics: any[]
  paymentMethods?: PaymentMethod[]
  coinBonuses?: CoinBonuse[]
}

export interface SocialMetaJson {
  website_url: string
  whitepaper_url: string
}

export interface ICreateProject {
  projectName: string;
  tokenId: string;
  description: string;
  totalSupply: number;
  pricePerToken: number;
}

export interface IUpdateProjectInfo {
  projectId: number;
  projectName: string;
  tokenId: string;
  description: string;
  totalSupply: number;
  pricePerToken: number;
}