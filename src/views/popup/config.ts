export interface OptionType {
  label: string;
  value: string;
  color?: string; // optional color
}

export const pageOptions: OptionType[] = [
  { label: 'All Pages', value: '*', color: '#003049' },
  { label: 'Homepage', value: '/', color: '#1890ff' },
  { label: 'Magic Link', value: '/magic-link', color: '#722ed1' },
  { label: 'Login', value: '/login', color: '#52c41a' },
  { label: 'Register', value: '/register', color: '#52c41a' },
  { label: 'Confirmation', value: '/accounts/confirmation', color: '#13c2c2' },
  {
    label: 'Reset Password',
    value: '/accounts/password_reset',
    color: '#13c2c2',
  },
  { label: 'Forgot Password', value: '/forgot_password', color: '#13c2c2' },
  {
    label: 'Email Verification',
    value: '/email-verification',
    color: '#13c2c2',
  },
  { label: 'Our Team', value: '/meca-team', color: '#722ed1' },
  { label: 'Coin List', value: '/coin-list', color: '#2f54eb' },
  { label: 'Coin Detail', value: '/coin-list/detail', color: '#2f54eb' },
  { label: 'Referral', value: '/referral', color: '#722ed1' },
  { label: 'Listing Submit', value: '/listing', color: '#fa8c16' },
  { label: 'Presale', value: '/presale', color: '#fa8c16' },
  { label: 'Presale Detail', value: '/presale/detail', color: '#fa8c16' },
  { label: '404 Page', value: '/404', color: '#f5222d' },
  { label: '500 Page', value: '/500', color: '#f5222d' },
  { label: 'Trading Screen', value: '/market', color: '#1890ff' },
  { label: 'Markets', value: '/markets', color: '#1890ff' },
  { label: 'Coin Fee', value: '/coin-fee', color: '#722ed1' },
  { label: 'Announcements', value: '/news', color: '#faad14' },
  { label: 'Announcement Detail', value: '/news/detail', color: '#faad14' },
  { label: 'KYC', value: '/profile/kyc', color: '#f759ab' },
  { label: 'Orders', value: '/orders', color: '#13c2c2' },
  { label: 'History', value: '/history', color: '#13c2c2' },
  { label: 'Confirm', value: '/confirm', color: '#faad14' },
  { label: 'Profile', value: '/profile', color: '#52c41a' },
  { label: 'Wallets', value: '/wallets', color: '#2f54eb' },
  {
    label: 'Withdraw Transaction',
    value: '/wallets/transaction/withdraw',
    color: '#f5222d',
  },
  {
    label: 'Deposit Transaction',
    value: '/wallets/transaction/deposit',
    color: '#52c41a',
  },
  { label: 'Deposit Coin', value: '/wallets/deposit/coin', color: '#722ed1' },
  { label: 'Deposit Fiat', value: '/wallets/deposit/fiat', color: '#722ed1' },
  { label: 'Withdraw Coin', value: '/wallets/withdraw/coin', color: '#f5222d' },
  { label: 'Withdraw Fiat', value: '/wallets/withdraw/fiat', color: '#f5222d' },
  { label: 'Transactions', value: '/transactions', color: '#1890ff' },
  { label: 'Airdrops', value: '/airdrops', color: '#f759ab' },
  { label: 'Vote', value: '/vote', color: '#fa541c' },
  { label: 'Listing Submit', value: '/listing/submit', color: '#fa541c' },
  { label: 'Listing Complete', value: '/listing/complete', color: '#52c41a' },
  { label: 'Coming Soon', value: '/coming', color: '#d9d9d9' },
];

export const countryOptions: OptionType[] = [
  { label: 'All Countries', value: '*', color: '#003049' },
  { label: 'United States', value: 'US', color: '#1890ff' },
  { label: 'Canada', value: 'CA', color: '#722ed1' },
  { label: 'Vietnam', value: 'VN', color: '#13c2c2' },
  { label: 'Korea', value: 'KR', color: '#eb2f96' },
  { label: 'Japan', value: 'JP', color: '#fa541c' },
  { label: 'France', value: 'FR', color: '#faad14' },
  { label: 'Germany', value: 'DE', color: '#2f54eb' },
  { label: 'China', value: 'CN', color: '#f5222d' },
  { label: 'Thailand', value: 'TH', color: '#a0d911' },
];

export const deviceOptions: OptionType[] = [
  { label: 'All Devices', value: '*', color: '#003049' },
  { label: 'Web', value: 'web', color: '#722ed1' },
  { label: 'Mobile', value: 'mobile', color: '#13c2c2' },
];

export const userGroupOptions: OptionType[] = [
  { label: 'All Users', value: '*', color: '#003049' },
  { label: 'Super Admin', value: 'superadmin', color: '#f5222d' },
  { label: 'Admin', value: 'admin', color: '#fa541c' },
  { label: 'Member', value: 'member', color: '#1890ff' },
  { label: 'Trader', value: 'trader', color: '#52c41a' },
  { label: 'Banned', value: 'banned', color: '#f5222d' },
];

export const loginOptions: OptionType[] = [
  { label: 'All Users', value: '*', color: '#595959' }, // neutral gray
  { label: 'Logged In', value: 'logined', color: '#52c41a' }, // green
  { label: 'Not Logged In', value: 'not-logined', color: '#f5222d' }, // red
];
