export interface IReferralAnalytics {
  charts: Charts;
  config: Config;
  totalReferralsToday: number;
  cronjobStatus: {
    scanReferral: string;
    scanCommision: string;
    distributeReward: string;
  };
}

interface Charts {
  labels: string[];
  data: number[];
}

interface Config {
  commissionRate: number;
}
