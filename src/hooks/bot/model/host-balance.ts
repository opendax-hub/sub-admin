import React from "react";

export type IChart = 'down' | 'up' | 'balance' | 'default';
export interface IBalance {
    memberId: string;
    currencyId: string;
    balance: string;
    locked: string;
    createdAt: string;
    updatedAt: string;
    iconUrl: string;
    chart?: IChart | React.ReactNode;
  }