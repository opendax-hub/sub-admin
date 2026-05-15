import { Moment } from "moment";

export interface Reward {
    period: number,
    annualRate: number,
    rewardId?: number,
}

export interface Lending {
    id?: number,
    name: string,
    currencyId: string,
    refLink: string,
    totalAmount: number,
    minAmount: number,
    capAmount: number,
    capAmountPerUser: number,
    active: boolean,
    time: Moment[],
    description: string,
    rewards: Reward[]
    startTime: string,
    endTime: string,
}