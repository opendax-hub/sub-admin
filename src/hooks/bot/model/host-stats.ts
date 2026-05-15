export interface IHostTransferStats {
  stats: TransferStats[];
  dates: string[];
}

export interface TransferStats {
  currencyId: string;
  iconUrl: string;
  receive: any;
  send: any;
}
