import { Loading } from 'components';
import { lazy, Suspense, memo } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import StakeAdminProducts from './stake/products/ProductList';
import CreateStakeProduct from './stake/products/CreateProduct';
import EditStakeProduct from './stake/products/EditProduct';
import CurrencyOrderManagement from './stake/products/CurrencyOrderManagement';
import StakeAdminUsers from './stake/stakes/StakeList';
import { StakeEventsList } from './stake/events';
import CreateMember from './ourTeam/screen/createMember/CreateMember';
import MemberList from './ourTeam/screen/listMember/ListMember';
import MemberDetail from './ourTeam/containers/detailMember/memberDetail';
import EditMember from './ourTeam/containers/editMember/editMember';
import CreateLending from './lending/pages/createLending/CreateLending';
import ListLending from './lending/pages/lendingList/ListLending';
import LendingStatistics from './lending/pages/lendingStatistic/LendingStatistics';
import PeriodHistories from './lending/pages/histories/RewardHistories';
import MemberLending from './lending/pages/memberLending/MemberLending';
import MemberHistories from './lending/pages/histories/MemberHistories';
import HistoriesOfDate from './lending/pages/histories/HistoriesOfDate';
import WithdrawHistories from './lending/pages/withdraws/WithdrawHistories';
import LendingDetail from './lending/pages/lendingDetail/LendingDetail';
import EditLending from './lending/pages/editLending/EditLending';
import PayHistories from './lending/pages/pay/payHistories';
import BackList from './security/BackList';
import RelativeUser from './security/RelativeUser';
import IpBlackList from './security/IpBlackList';
import ListHiddenMarket from './market-time/ListHiddenMarket';
import Listing from './submitListing/screens/Listing';
import ListingDetail from './submitListing/screens/Detail';
import BlockchainType from './submitListing/screens/BlockchainType';
import LisedPair from './submitListing/screens/LisedPair';
import CoinList from './coinList/pages/CoinList';
import CoinDetail from './coinList/pages/CoinDetail';
import EditCoin from './coinList/pages/EditCoin';
import CreateCoin from './coinList/pages/CreateCoin';
import ArticleTags from './annoucement/pages/Article/screens/ArticleTags';
import WinnerList from './telegram-task/WinnerList';
import { PostNews } from './postNews';
import MemeMarket from './market-time/MemeMarket';
import { CompetitionList } from './competition/pages/CompetitionList';
import { CreateCompetition } from './competition/pages/CreateCompetition';
import { CompetitionDetail } from './competition/pages/CompetitionDetail';
import { EditCompetition } from './competition/pages/EditCompetition';
import { CompetitionAward } from './competition/pages/CompetitionAward';
import ListDiscordMember from './security/SocialDiscordMembers';
import ListTeleMember from './security/SocialTeleMembers';
import { CompetitionRanking } from './competition/pages/CompetitionRanking';
import TemplatePage from './email/screens/EmailPage';
import EmailJobs from './email/screens/EmailJobs';
import EmailLogs from './email/screens/EmailLogs';
import EmailDeleteLogs from './email/screens/EmailDeleteLogs';
import { APP_BASE_URL } from '@/constants';

const EmailRecipientFilter = lazy(
  () => import('./email/containers/EmailRecipientFilter')
);
const EmailDashboard = lazy(() => import('./email/screens/EmailDashboard'));

const KYCListingPage = lazy(() => import('./kyc/pages/KYCListingPage'));
const KYCDetailPage = lazy(() => import('./kyc/pages/KYCDetailPage'));
const KYCBlackListPage = lazy(() => import('./kyc/pages/KYCBlackListPage'));

const AirdropDetail = lazy(() => import('./airdrop/pages/Detail'));
const AirdropsPage = lazy(() => import('./airdrop/pages/ListInfo'));
const TaskAirdropPage = lazy(() => import('./airdrop/pages/Task'));

const DepositStaticPage = lazy(
  () => import('./statistic/pages/DepositStatisticPage')
);
const WithdrawStatisticPage = lazy(
  () => import('./statistic/pages/WithdrawStatisticPage')
);
const TradeStatisticPage = lazy(
  () => import('./statistic/pages/TradeStatisticPage')
);
const ArticleCreate = lazy(
  () => import('./annoucement/pages/Article/screens/announcement')
);
const ArticleDetail = lazy(
  () => import('./annoucement/pages/Article/screens/ArticleDetail')
);
const ArticleList = lazy(
  () => import('./annoucement/pages/Article/screens/ArticleList')
);
const BannerList = lazy(
  () => import('./annoucement/pages/Banner/screens/BannerList')
);

const ChildCurrenciesPage = lazy(
  () => import('./wallet/pages/ChildCurrencies')
);
const EmailCurrenciesPage = lazy(
  () => import('./wallet/pages/EmailCurrencies')
);
const PaypalDepositPage = lazy(() => import('./paypal/screens/PaypalDeposit'));
const PaypayWithdrawPage = lazy(
  () => import('./paypal/screens/PaypalWithdraw')
);

const ListingPendingListPage = lazy(
  () => import('./listing/screens/ListingPendingList')
);

const ListingPendingDetailPage = lazy(
  () => import('./listing/screens/ListingPendingDetail')
);

const ListingApprovedListPage = lazy(
  () => import('./listing/screens/ListingApprovedList')
);

const ListingApprovedDetailPage = lazy(
  () => import('./listing/screens/ListingApprovedDetail')
);

const ProfitChartsPage = lazy(
  () => import('./profit/pages/deposit/ProfitCharts')
);

const ProfitDepositWalletPage = lazy(
  () => import('./profit/pages/deposit/ProfitDepositWallet')
);

const ProfitTradeWalletPage = lazy(
  () => import('./profit/pages/trade/ProfitTradeWallet')
);

const ProfitHistoryPage = lazy(
  () => import('./profit/pages/history/ProfitHistory')
);

const BotListInfo = lazy(() => import('./bots/pages/ListInfo'));
const BotDetail = lazy(() => import('./bots/pages/DetailBot'));
const BotWallets = lazy(() => import('./bots/pages/Wallets'));
const BotsLiquidHost = lazy(() => import('./bots/pages/Host'));
const BalancePage = lazy(() => import('./bots/pages/Balance'));

const ReferralDashboard = lazy(() => import('./referral/dashboard/index'));
const ReferralReward = lazy(() => import('./referral/reward/RewardConfig'));
const ReferralConfigRatePage = lazy(
  () => import('./referral/commission/ConfigRate')
);

const ReferralDistributionStatistics = lazy(
  () => import('./referral/distribution/DistributionStatistics')
);

const UserDeviceTokensScreen = lazy(
  () => import('./push-notification/UserDeviceTokensScreen')
);
const PushNotificationScreen = lazy(
  () => import('./push-notification/PushNotificationScreen')
);
const PushHistoryScreen = lazy(
  () => import('./push-notification/PushHistoryScreen')
);

const PreSaleListScreen = lazy(() => import('./pre-sale/PresaleListScreen'));
const ProjectDetailScreen = lazy(
  () => import('./pre-sale/PresaleProjectDetailScreen')
);
const PresaleAnalyticsScreen = lazy(
  () => import('./pre-sale/PresaleAnalyticsScreen')
);
const PresaleBotConfigManager = lazy(
  () => import('./pre-sale/PresaleBotConfigManager')
);

const LendingDespositPage = lazy(
  () => import('./wallet/pages/LendingDesposit')
);

const WithdrawFeePage = lazy(() => import('./wallet/pages/WithdrawFee'));
const WithdrawHistoryPage = lazy(
  () => import('./wallet/pages/WithdrawHistory')
);
const DepositEmailJobsPage = lazy(
  () => import('./wallet/pages/DepositEmailJobs')
);
const WithdrawEmailJobsPage = lazy(
  () => import('./wallet/pages/WithdrawEmailJobs')
);

const PopupListScreen = lazy(() => import('./popup/screens/PopupListScreen'));
const PopupCreatePopupScreen = lazy(
  () => import('./popup/screens/PopupCreatePopupScreen')
);
const PopupEditScreen = lazy(() => import('./popup/screens/PopupEditScreen'));

const ProductList = lazy(() => import('./earn/products/pages/ProductList'));
const WithdrawList = lazy(() => import('./earn/withdraws/WithdrawList'));
const WalletList = lazy(() => import('./earn/wallets/WalletList'));
const RewardsAdmin = lazy(() => import('./earn/rewards/pages/RewardsAdmin'));

const ManageAppViews = () => {
  return (
    <Suspense fallback={<Loading cover='content' />}>
      <Routes>
        <Route path={APP_BASE_URL}>
          <Route path='statistic/deposit' element={<DepositStaticPage />} />
          <Route path='statistic/trade' element={<TradeStatisticPage />} />
          <Route
            path='statistic/withdraw'
            element={<WithdrawStatisticPage />}
          />

          <Route
            path='kyc/detail/:uid/:update_at'
            element={<KYCDetailPage />}
          />
          <Route path='kyc/list' element={<KYCListingPage />} />
          <Route path='kyc/black-list' element={<KYCBlackListPage />} />

          <Route
            path='announcement/article/create'
            element={<ArticleCreate />}
          />
          <Route path='announcement/article/list' element={<ArticleList />} />
          <Route
            path='announcement/article/detail/:articleId'
            element={<ArticleDetail />}
          />
          <Route path='announcement/banner/list' element={<BannerList />} />
          <Route path='announcement/article/tag' element={<ArticleTags />} />
          <Route path='announcement/postNews' element={<PostNews />} />

          <Route path='kyc'>
            <Route path='detail/:uid/:update_at' element={<KYCDetailPage />} />
            <Route path='list' element={<KYCListingPage />} />
            <Route path='black-list' element={<KYCBlackListPage />} />
          </Route>

          <Route path='announcement'>
            <Route path='article/create' element={<ArticleCreate />} />
            <Route path='article/list' element={<ArticleList />} />
            <Route
              path='article/detail/:articleId'
              element={<ArticleDetail />}
            />
            <Route path='banner/list' element={<BannerList />} />
          </Route>

          <Route path='wallet'>
            <Route path='child-currencies' element={<ChildCurrenciesPage />} />
            <Route path='email-currencies' element={<EmailCurrenciesPage />} />
            <Route path='lending-desposit' element={<LendingDespositPage />} />
            <Route path='withdraw-fee' element={<WithdrawFeePage />} />
            <Route path='withdraw-history' element={<WithdrawHistoryPage />} />
            <Route
              path='deposit-email-jobs'
              element={<DepositEmailJobsPage />}
            />
            <Route
              path='withdraw-email-jobs'
              element={<WithdrawEmailJobsPage />}
            />
          </Route>
          <Route path='paypal'>
            <Route path='deposit' element={<PaypalDepositPage />} />
            <Route path='withdraw' element={<PaypayWithdrawPage />} />
          </Route>
          <Route path='listing'>
            <Route path='pending' element={<ListingPendingListPage />} />
            <Route path='approved' element={<ListingApprovedListPage />} />
            <Route
              path='pending/detail/:id'
              element={<ListingPendingDetailPage />}
            />
            <Route
              path='approved/detail/:id'
              element={<ListingApprovedDetailPage />}
            />
          </Route>

          <Route path='stake'>
            <Route path='products' element={<StakeAdminProducts />} />
            <Route path='products/create' element={<CreateStakeProduct />} />
            <Route path='products/edit/:id' element={<EditStakeProduct />} />
            <Route
              path='products/currency-order'
              element={<CurrencyOrderManagement />}
            />
            <Route path='users' element={<StakeAdminUsers />} />
            <Route path='events' element={<StakeEventsList />} />
          </Route>
          {/* <Route path='team'>
            <Route path='create' element={<CreateMember />} />
            <Route path='list' element={<MemberList />} />
            <Route path='detail/:member_id' element={<MemberDetail />} />
            <Route path='edit/:member_id' element={<EditMember />} />
          </Route> */}
          <Route path='profit'>
            <Route path='charts' element={<ProfitChartsPage />} />
            <Route
              path='deposit/wallet'
              element={<ProfitDepositWalletPage />}
            />
            <Route path='trade/wallet' element={<ProfitTradeWalletPage />} />
            <Route path='trade/wallet' element={<ProfitTradeWalletPage />} />
            <Route path='history' element={<ProfitHistoryPage />} />
          </Route>
          <Route path='bots'>
            <Route path='listInfo' element={<BotListInfo />} />
            <Route path='listInfo/:id' element={<BotDetail />} />
            <Route path='wallets' element={<BotWallets />} />
            <Route path='host' element={<BotsLiquidHost />} />
            <Route path='balance' element={<BalancePage />} />
          </Route>
          {/* <Route path='airdrop'>
            <Route index element={<AirdropsPage />}></Route>
            <Route path=':id' element={<AirdropDetail />} />
            <Route path='task' element={<TaskAirdropPage />} />
          </Route> */}
          <Route path='lending'>
            <Route path='create' element={<CreateLending />} />
            <Route path='list' element={<ListLending />} />
            <Route
              path='statistics/:lendingId'
              element={<LendingStatistics />}
            />
            <Route path='period/histories' element={<PeriodHistories />} />
            <Route path='members' element={<MemberLending />} />
            <Route path='member/histories/:uid' element={<MemberHistories />} />
            <Route path='histories/all' element={<HistoriesOfDate />} />
            <Route path='withdraws' element={<WithdrawHistories />} />
            <Route path='edit/:lendingId' element={<EditLending />} />
            <Route path='detail/:lendingId' element={<LendingDetail />} />
            <Route path='pay-histories' element={<PayHistories />} />
          </Route>
          <Route path='check-user'>
            <Route path='all' element={<BackList />} />
            <Route path='ip/all' element={<IpBlackList />} />
            <Route path='detail/:userIp' element={<RelativeUser />} />
          </Route>

          <Route path='tele-members' element={<ListTeleMember />} />
          <Route path='discord-members' element={<ListDiscordMember />} />
          <Route path='market-time'>
            <Route path='all' element={<ListHiddenMarket />} />
            <Route path='meme' element={<MemeMarket />} />
          </Route>
          <Route path='listing'>
            <Route index element={<Listing />} />
            <Route path='detail/:id' element={<ListingDetail />} />
            <Route path='blockchainType' element={<BlockchainType />} />
            <Route path='LisedPair' element={<LisedPair />} />
          </Route>
          <Route path='referral'>
            <Route path='config' element={<ReferralConfigRatePage />} />
            <Route path='dashboard' element={<ReferralDashboard />} />
            <Route path='reward/config' element={<ReferralReward />} />
            <Route
              path='distribution-stats'
              element={<ReferralDistributionStatistics />}
            />
          </Route>
          <Route path='coin-list'>
            <Route index element={<CoinList />} />
            <Route path='detail/:id' element={<CoinDetail />} />
            <Route path='edit/:id' element={<EditCoin />} />
            <Route path='create' element={<CreateCoin />} />
          </Route>
          <Route path='push-notification'>
            <Route path='users' element={<UserDeviceTokensScreen />} />
            <Route path='push' element={<PushNotificationScreen />} />
            <Route path='history' element={<PushHistoryScreen />} />
          </Route>
          <Route path='telegram-event'>
            <Route path='winners' element={<WinnerList />} />
          </Route>
          <Route path='pre-sale'>
            <Route path='list' element={<PreSaleListScreen />} />
            <Route path='detail/:id' element={<ProjectDetailScreen />} />
            <Route path='analytics/:id' element={<PresaleAnalyticsScreen />} />
            <Route
              path='bots-buy-config'
              element={<PresaleBotConfigManager />}
            />
          </Route>
          <Route path='competitions'>
            <Route path='list' element={<CompetitionList />} />
            <Route
              path='detail/:competitionId'
              element={<CompetitionDetail />}
            />
            <Route path='edit/:competitionId' element={<EditCompetition />} />
            <Route path='create' element={<CreateCompetition />} />
            <Route path='award/:competitionId' element={<CompetitionAward />} />
            <Route
              path='ranking/:competitionId'
              element={<CompetitionRanking />}
            />
            <Route path='history'></Route>
          </Route>
          <Route path='popup'>
            <Route path='campaign' element={<PopupListScreen />} />
            <Route path='create-popup' element={<PopupCreatePopupScreen />} />
            <Route path='edit/:popupId' element={<PopupEditScreen />} />
          </Route>
          <Route path='email'>
            <Route path='dashboard' element={<EmailDashboard />} />
            <Route path='recipient-filter' element={<EmailRecipientFilter />} />
            <Route path='template' element={<TemplatePage />} />
            <Route path='create' element={<EmailJobs />} />
            <Route path='logs/:id' element={<EmailLogs />} />
            <Route path='cache' element={<EmailDeleteLogs />} />
          </Route>
          <Route path='earn'>
            <Route path='products' element={<ProductList />} />
            <Route path='withdraws' element={<WithdrawList />} />
            <Route path='wallets' element={<WalletList />} />
            <Route path='rewards' element={<RewardsAdmin />} />
          </Route>
        </Route>
        {/* <Route path='*' element={<Navigate to={APP_BASE_URL} />} /> */}
      </Routes>
    </Suspense>
  );
};

export default memo(ManageAppViews);
