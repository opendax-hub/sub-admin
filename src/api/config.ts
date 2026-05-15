import {
  DEFAULT_KYC_STEPS,
  ORDER_BOOK_DEFAULT_SIDE_LIMIT,
  STORAGE_DEFAULT_LIMIT,
} from '@/constants';
import './dev';

import { Config } from './types';

export const defaultConfig: Config = {
  api: {
    arkeUrl: '',
    finexUrl: '',
    ieoAPIUrl: '/api/v2/ieo',
    sunshineUrl: '/api/v2/sunshine',
    airdropUrl: '/api/v2/airdrop',
    giftUrl: '/api/v2/gift',
    stakingUrl: '/api/v2/staking',
    walletUrl: '/api/v2/wallet',
    referralUrl: '/api/v2/referral',
    competitionUrl: '/api/v2/competition/admin',
    authUrl: '/api/v2/user',
    tradeUrl: '/api/v2/spot',
    applogicUrl: '/api/v2/applogic',
    rangerUrl: `wss://${window.location.origin.split('//')[1]}/api/v2/ranger`,
    holderUrl: '/api/v2/holder',
    transactionUrl: '/api/v2/transaction',
    statisticUrl: '/api/v2/statistic',
    newKycUrl: '/api/v2/newKyc/admin',
    bannerUrl: '/api/v2/banner',
    withdrawLimitUrl: '/api/v2/withdrawLimit',
    announcementUrl: '/api/v2/announcement',
    paypalUrl: '/api/v2/paypal',
    listingUrl: '/api/v2/listing',
    profitUrl: '/api/v2/profit',
    botsLiquidUrl: '/api/v2/botsLiquid',
    teamUrl: '/api/v2/team/admin',
    lendingUrl: '/api/v2/lending/admin',
    securityUrl: '/api/v2/security',
    markettimeUrl: '/api/v2/markettime',
    submitListingUrl: '/api/v2/submitListing',
    coinListUrl: '/api/v2/coinList/admin',
    pushNotificationUrl: '/api/v2/push-notification',
    telegramTaskUrl: '/api/v2/telegramTask',
    newsUrl: '/api/v2/postNews',
    preSaleUrl: '/api/v2/pre-sale',
    emailUrl: '/api/v2/email',
    popupUrl: '/api/v2/popup',
    earnUrl: '/api/v2/earn',
  },
  minutesUntilAutoLogout: '35',
  withCredentials: false,
  finex: false,
  gaTrackerKey: 'G-XZ7D8B0TW8',
  rangerReconnectPeriod: '1',
  msAlertDisplayTime: '5000',
  incrementalOrderBook: true,
  isResizable: false,
  isDraggable: false,
  languages: ['mn', 'en'],
  sessionCheckInterval: '15000',
  balancesFetchInterval: '15000',
  passwordEntropyStep: 14,
  showLanding: true,
  sentryEnabled: false,
  kycSteps: ['email', 'phone', 'profile', 'document', 'address'],
  // api: {
  // 	authUrl: '',
  // 	tradeUrl: '',
  // 	applogicUrl: '',
  // 	rangerUrl: '',
  // 	arkeUrl: '',
  // 	finexUrl: '',
  // 	ieoAPIUrl: '',
  // 	sunshineUrl: '',
  // 	airdropUrl: '',
  // 	stakingUrl: '',
  // 	walletUrl: '',
  // 	referralUrl: '',
  // 	transactionUrl: '',
  // },
  // minutesUntilAutoLogout: '30',
  // rangerReconnectPeriod: '1',
  // withCredentials: true,
  storage: {},
  // gaTrackerKey: '',
  // msAlertDisplayTime: '5000',
  // incrementalOrderBook: false,
  // finex: false,
  // isResizable: false,
  // isDraggable: false,
  // languages: ['en'],
  // sessionCheckInterval: '15000',
  // balancesFetchInterval: '15000',
  // passwordEntropyStep: 0,
  // showLanding: true,
  // sentryEnabled: false,
  // kycSteps: ['email', 'profile', 'document', 'address'],
};

export const Cryptobase = {
  config: defaultConfig,
};

declare global {
  interface Window {
    env: Config;
  }
}

window.env = window.env || defaultConfig;
Cryptobase.config = { ...window.env };
//hot custome env
Cryptobase.config.api.competitionUrl =
  Cryptobase.config.api.competitionUrl || '/api/v2/competition/admin';
Cryptobase.config.api.airdropUrl =
  Cryptobase.config.api.airdropUrl || '/api/v2/airdrop';
  Cryptobase.config.api.giftUrl = Cryptobase.config.api.giftUrl || '/api/v2/gift';
Cryptobase.config.api.sunshineUrl =
  Cryptobase.config.api.sunshineUrl || '/api/v2/sunshine';
Cryptobase.config.api.stakingUrl =
  Cryptobase.config.api.stakingUrl || '/api/v2/staking';
Cryptobase.config.api.ieoAPIUrl =
  Cryptobase.config.api.ieoAPIUrl || '/api/v2/ieo';
Cryptobase.config.api.walletUrl =
  Cryptobase.config.api.walletUrl || '/api/v2/wallet';
Cryptobase.config.api.referralUrl =
  Cryptobase.config.api.referralUrl || '/api/v2/referral';
Cryptobase.config.api.transactionUrl =
  Cryptobase.config.api.transactionUrl || '/api/v2/transaction';
Cryptobase.config.api.statisticUrl =
  Cryptobase.config.api.statisticUrl || '/api/v2/statistic';
Cryptobase.config.api.newKycUrl =
  Cryptobase.config.api.newKycUrl || '/api/v2/newKyc';
Cryptobase.config.api.withdrawLimitUrl =
  Cryptobase.config.api.withdrawLimitUrl || '/api/v2/withdrawLimit';
Cryptobase.config.api.paypalUrl =
  Cryptobase.config.api.paypalUrl || '/api/v2/paypal';

Cryptobase.config.api.profitUrl =
  Cryptobase.config.api.profitUrl || '/api/v2/profit/admin';
Cryptobase.config.api.teamUrl =
  Cryptobase.config.api.teamUrl || '/api/v2/team/admin';
Cryptobase.config.api.lendingUrl =
  Cryptobase.config.api.lendingUrl || '/api/v2/lending/admin';

Cryptobase.config.api.securityUrl =
  Cryptobase.config.api.securityUrl || '/api/v2/security';
Cryptobase.config.api.markettimeUrl =
  Cryptobase.config.api.markettimeUrl || '/api/v2/markettime';
Cryptobase.config.api.submitListingUrl =  
  Cryptobase.config.api.submitListingUrl || '/api/v2/submitListing';
Cryptobase.config.api.coinListUrl =
  Cryptobase.config.api.coinListUrl || '/api/v2/coinList/admin';
Cryptobase.config.api.pushNotificationUrl =
  Cryptobase.config.api.pushNotificationUrl || '/api/v2/push-notification';
Cryptobase.config.api.telegramTaskUrl =
  Cryptobase.config.api.telegramTaskUrl || '/api/v2/telegramTask';
Cryptobase.config.api.newsUrl =
  Cryptobase.config.api.newsUrl || '/api/v2/postNews';
Cryptobase.config.api.preSaleUrl =
  Cryptobase.config.api.preSaleUrl || '/api/v2/pre-sale';
Cryptobase.config.api.competitionUrl =
  Cryptobase.config.api.competitionUrl || '/api/v2/competition';
Cryptobase.config.api.emailUrl =
  Cryptobase.config.api.emailUrl || '/api/v2/email';
Cryptobase.config.api.competitionUrl =
  Cryptobase.config.api.competitionUrl || '/api/v2/competition/admin';
Cryptobase.config.api.popupUrl =
  Cryptobase.config.api.popupUrl || '/api/v2/popup';
Cryptobase.config.api.earnUrl =  Cryptobase.config.api.earnUrl || '/api/v2/earn';

//end custome env
Cryptobase.config.storage = Cryptobase.config.storage || {};

export const competitionUrl = () => Cryptobase.config.api.competitionUrl;
export const tradeUrl = () => Cryptobase.config.api.tradeUrl;
export const authUrl = () => Cryptobase.config.api.authUrl;
export const applogicUrl = () => Cryptobase.config.api.applogicUrl;
export const sunshineUrl = () => Cryptobase.config.api.sunshineUrl;
export const airdropUrl = () => Cryptobase.config.api.airdropUrl;
export const giftUrl = () => Cryptobase.config.api.giftUrl;
export const ieoAPIUrl = () => Cryptobase.config.api.ieoAPIUrl;
export const stakingUrl = () => Cryptobase.config.api.stakingUrl;
export const walletUrl = () => Cryptobase.config.api.walletUrl;
export const referralUrl = () => Cryptobase.config.api.referralUrl;
export const transactionUrl = () => Cryptobase.config.api.transactionUrl;
export const statisticUrl = () => Cryptobase.config.api.statisticUrl;
export const newKycUrl = () => Cryptobase.config.api.newKycUrl;
export const bannerUrl = () => Cryptobase.config.api.bannerUrl;
export const withdrawLimitUrl = () => Cryptobase.config.api.withdrawLimitUrl;
export const announcementUrl = () => Cryptobase.config.api.announcementUrl;
export const paypalUrl = () => Cryptobase.config.api.paypalUrl;
export const listingUrl = () => Cryptobase.config.api.listingUrl;
export const profitUrl = () => Cryptobase.config.api.profitUrl;
export const rangerUrl = () => Cryptobase.config.api.rangerUrl;
export const botsLiquidUrl = () => Cryptobase.config.api.botsLiquidUrl;
export const teamUrl = () => Cryptobase.config.api.teamUrl;
export const lendingUrl = () => Cryptobase.config.api.lendingUrl;
export const securityUrl = () => Cryptobase.config.api.securityUrl;
export const markettimeUrl = () => Cryptobase.config.api.markettimeUrl;
export const arkeUrl = () => Cryptobase.config.api.arkeUrl || tradeUrl();
export const finexUrl = () => Cryptobase.config.api.finexUrl || tradeUrl();
export const submitListingUrl = () => Cryptobase.config.api.submitListingUrl;
export const coinListUrl = () => Cryptobase.config.api.coinListUrl;
export const pushNotificationUrl = () =>
  Cryptobase.config.api.pushNotificationUrl;
export const telegramTaskUrl = () => Cryptobase.config.api.telegramTaskUrl;
export const newsUrl = () => Cryptobase.config.api.newsUrl;
export const preSaleUrl = () => Cryptobase.config.api.preSaleUrl;
export const emailUrl = () => Cryptobase.config.api.emailUrl;
export const popupUrl = () => Cryptobase.config.api.popupUrl;
export const earnUrl = () =>  Cryptobase.config.api.earnUrl;

export const minutesUntilAutoLogout = (): string =>
  Cryptobase.config.minutesUntilAutoLogout || '5';
export const withCredentials = () => Cryptobase.config.withCredentials;
export const defaultStorageLimit = () =>
  Cryptobase.config.storage.defaultStorageLimit || STORAGE_DEFAULT_LIMIT;
export const orderBookSideLimit = () =>
  Cryptobase.config.storage.orderBookSideLimit || ORDER_BOOK_DEFAULT_SIDE_LIMIT;
export const gaTrackerKey = (): string => Cryptobase.config.gaTrackerKey || '';
export const msAlertDisplayTime = (): string =>
  Cryptobase.config.msAlertDisplayTime || '5000';
export const rangerReconnectPeriod = (): number =>
  Cryptobase.config.rangerReconnectPeriod
    ? Number(Cryptobase.config.rangerReconnectPeriod)
    : 1;
export const incrementalOrderBook = (): boolean =>
  Cryptobase.config.incrementalOrderBook || false;
export const isResizableGrid = (): boolean =>
  Cryptobase.config.isResizable || false;
export const isDraggableGrid = (): boolean =>
  Cryptobase.config.isDraggable || false;
export const languages =
  Cryptobase.config.languages && Cryptobase.config.languages.length > 0
    ? Cryptobase.config.languages
    : ['mn'];
export const sessionCheckInterval = (): string =>
  Cryptobase.config.sessionCheckInterval || '15000';
export const balancesFetchInterval = (): string =>
  '5000' || Cryptobase.config.balancesFetchInterval;
export const isFinexEnabled = (): boolean => Cryptobase.config.finex || false;
export const passwordEntropyStep = (): number =>
  Cryptobase.config.passwordEntropyStep;
export const showLanding = (): boolean => Cryptobase.config.showLanding;
export const sentryEnabled = () =>
  Cryptobase.config.sentryEnabled || defaultConfig.sentryEnabled;
export const kycSteps = (): string[] =>
  Cryptobase.config.kycSteps || DEFAULT_KYC_STEPS;
