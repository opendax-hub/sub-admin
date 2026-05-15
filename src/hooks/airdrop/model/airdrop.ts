import { ITag } from './tag';
import { ITask } from './task';
export interface IAirdropTag {
  airdropTagId?: string;
  airdropId: string;
  tagId: string;
  createdAt?: Date;
  tag?: ITag;
}

export interface IAirdropTask {
  taskId?: string;
  airdropId: string;
  createdAt?: Date;
  task?: ITask;
}

export interface coin {
  id: string;
  iconUrl: string;
}

export interface IAirdrop {
  airdropId?: string;
  airdropTitle?: string;
  maxClaim?: number;
  amount?: number;
  active?: number;
  startedAt?: Date;
  endedAt?: Date;
  distributionAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
  currencyId?: string;
  giftCurrencyId?: string;
  currency: coin;
  giftCurrency: coin;
  gifts?: IAirdropTask[];
  airdropTags?: IAirdropTag[];
}
