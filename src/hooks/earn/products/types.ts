export interface IProduct {
  id: string
  hostMemberId: string
  minAmount: string
  currencyId: string
  name: string
  type: string
  description: string
  lockPeriod?: number
  annualRate: string
  status: string
  createdAt: string
  updatedAt: string
  iconUrl: string
}

export interface ICreateProductBody {
  currencyId: string;
  name: string;
  type: 'flexible' | 'locked';
  description: string;
  lockPeriod: number;
  annualRate: string;
  minAmount: string;
  hostUid: string;
  status: 'active' | 'inactive' | 'coming_soon';
}

export interface IUpdateProductStatusBody {
  status: 'active' | 'inactive' | 'coming_soon';
}

export interface IUpdateProductRateBody {
  annualRate: string;
}

export interface IUpdateProductMinAmountBody {
  minAmount: string;
}

export interface IUpdateHostUidBody {
  hostUid: string;
}

export interface IProductsResponse {
  data: IProduct[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
