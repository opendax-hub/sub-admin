export interface IProfitWallet {
  currencyId: string;
  total: string;
  remaining: string;
  spent: string;
}

export interface IProfitWithdrawHistory {
  id: string;
  type: string | null;
  memberId: string;
  currencyId: string;
  amount: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IMember {
  id: string;
  uid: string;
  email: string;
  level: number;
  role: string;
  group: string;
  state: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IInvestor {
  id: string;
  uid: string;
  memberId: number;
  rate: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProfitDepositWithdrawBody {
  uid: string;
  amount: number;
  currency_id: string;
}

export interface ProfitCreateInvestorBody {
  uid: string;
  rate: number;
}

export interface IProfitDeposit {
  depositId: string;
  amount: number;
}

export interface IProfitWithdraw {
  withdrawId: number;
  amount: number;
}

export interface IProfitStatData {
  _id: string;
  currencyId: string;
  depositStat: {
    totalDepositAmount: number;
    totalDepositFee: number;
    count: number;
    avgDepositAmount: number;
    firstDeposit: string;
    lastDeposit: string;
    minDepositAmount: number;
    minDeposit: IProfitDeposit;
    maxDepositAmount: number;
    maxDeposit: IProfitDeposit;
  };
  withdrawStat: {
    _id: string;
    currencyId: string;
    totalWithdrawAmount: number;
    totalWithdrawFee: number;
    count: number;
    avgWithdrawAmount: number;
    firstWithdraw: string;
    lastWithdraw: string;
    minWithdrawAmount: number;
    minWithdraw: IProfitWithdraw;
    maxWithdrawAmount: number;
    maxWithdraw: IProfitWithdraw;
  };
  changeValue: {
    positive: boolean;
    value: string;
  };
  iconUrl: string;
}

export interface IProfitStats {
  stats: IProfitStatData[];
  logs: {
    deposit: {
      lastUpdatedTime: string;
    };
    withdraw: {
      lastUpdatedTime: string;
    };
  };
}
