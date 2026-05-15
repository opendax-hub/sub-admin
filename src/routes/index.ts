import { APP_BASE_URL } from '@/constants';
import { BiSolidTimer, BiTag, BiWallet } from 'react-icons/bi';
import { CiBoxList, CiViewList } from 'react-icons/ci';
import {
  FaBell,
  FaEnvelope,
  FaList,
  FaRobot,
  FaTasks,
  FaWpforms,
} from 'react-icons/fa';
import { GiChampions, GiReceiveMoney, GiTatteredBanner } from 'react-icons/gi';
import { GrAnnounce, GrArticle } from 'react-icons/gr';
import { LuNetwork } from 'react-icons/lu';
import {
  MdAttachMoney,
  MdCreateNewFolder,
  MdDashboard,
  MdList,
  MdManageHistory,
  MdOutlineNotificationAdd,
  MdOutlinePersonOff,
  MdOutlineSendToMobile,
  MdPeopleOutline,
  MdRemove,
} from 'react-icons/md';

import {
  BsBarChartSteps,
  BsBookmark,
  BsCurrencyExchange,
  BsDiscord,
  BsFilePersonFill,
  BsFillBookmarkCheckFill,
  BsFillBookmarkDashFill,
  BsFillFileEarmarkPersonFill,
  BsFillPencilFill,
  BsGear,
  BsTelegram,
  BsList,
} from 'react-icons/bs';
import { IoMdAdd } from 'react-icons/io';

const ROUTES = [
  {
    title: 'EARN MANAGE',
    path_prefix: 'earn',
    icons: BiWallet,
    items: [
      {
        title: 'Products',
        path: `${APP_BASE_URL}/earn/products`,
        icons: CiViewList,
      },
      {
        title: 'Wallets',
        path: `${APP_BASE_URL}/earn/wallets`,
        icons: BiWallet,
      },
      {
        title: 'Withdraws',
        path: `${APP_BASE_URL}/earn/withdraws`,
        icons: GiReceiveMoney,
      },
      {
        title: 'Rewards',
        path: `${APP_BASE_URL}/earn/rewards`,
        icons: GiReceiveMoney,
      },
    ]
  },
  {
    title: 'STAKE MANAGE',
    path_prefix: 'stake',
    icons: BiWallet,
    items: [
      {
        title: 'Products',
        path: `${APP_BASE_URL}/stake/products`,
        icons: BsCurrencyExchange,
      },
      {
        title: 'Currency Order',
        path: `${APP_BASE_URL}/stake/products/currency-order`,
        icons: BsCurrencyExchange,
      },
      {
        title: 'User Stakes',
        path: `${APP_BASE_URL}/stake/users`,
        icons: BsCurrencyExchange,
      },
      {
        title: 'Events',
        path: `${APP_BASE_URL}/stake/events`,
        icons: BsList,
      },
    ],
  },
  /*   {
      title: 'KYC MANAGE',
      path_prefix: 'kyc',
      icons: BsFilePersonFill,
      items: [
        {
          title: 'KYC List',
          path: `${APP_BASE_URL}/kyc/list`,
          icons: BsFilePersonFill,
        },
        {
          title: 'KYC Black List',
          path: `${APP_BASE_URL}/kyc/black-list`,
          icons: MdOutlinePersonOff,
        },
      ],
    }, */
  {
    title: 'ANNOUNCEMENT MANAGE',
    path_prefix: 'announcement',
    icons: GrAnnounce,
    items: [
      {
        title: 'Create Article',
        path: `${APP_BASE_URL}/announcement/article/create`,
        icons: BsFillPencilFill,
      },
      {
        title: 'Article List',
        path: `${APP_BASE_URL}/announcement/article/list`,
        icons: GrArticle,
      },
      {
        title: 'Banner List',
        path: `${APP_BASE_URL}/announcement/banner/list`,
        icons: GiTatteredBanner,
      },
      {
        title: 'Article Tag',
        path: `${APP_BASE_URL}/announcement/article/Tag`,
        icons: BiTag,
      },
      {
        title: 'Social post',
        path: `${APP_BASE_URL}/announcement/postNews`,
        icons: BsFillPencilFill,
      },
    ],
  },
  {
    title: 'POP-UP',
    path_prefix: 'popup',
    icons: GrAnnounce,
    items: [
      {
        title: 'Popup List',
        path: `${APP_BASE_URL}/popup/campaign`,
        icons: FaList,
      },
      {
        title: 'Create Popup',
        path: `${APP_BASE_URL}/popup/create-popup`,
        icons: MdOutlineNotificationAdd,
      },
    ],
  },
  /*   {
      title: 'PRE-SALE',
      path_prefix: 'pre-sale',
      icons: MdAttachMoney,
      items: [
        {
          title: 'Pre-Sale List',
          path: `${APP_BASE_URL}/pre-sale/list`,
          icons: MdAttachMoney,
        },
        {
          title: 'Pre-Sale Bots Buy Config',
          path: `${APP_BASE_URL}/pre-sale/bots-buy-config`,
          icons: FaRobot,
        },
      ],
    }, */
  {
    title: 'WALLET CONFIG',
    path_prefix: 'wallet',
    icons: BiWallet,
    items: [
      {
        title: 'Child Currencies',
        path: `${APP_BASE_URL}/wallet/child-currencies`,
        icons: BsCurrencyExchange,
      },
      {
        path: `${APP_BASE_URL}/wallet/withdraw-fee`,
        icons: BsCurrencyExchange,
        title: 'Withdraw Fee',
      },
      {
        path: `${APP_BASE_URL}/wallet/withdraw-history`,
        icons: BsCurrencyExchange,
        title: 'Withdraw History',
      },
      {
        title: 'Email Currencies',
        path: `${APP_BASE_URL}/wallet/email-currencies`,
        icons: FaEnvelope,
      },
      {
        path: `${APP_BASE_URL}/wallet/deposit-email-jobs`,
        icons: FaEnvelope,
        title: 'Deposit Email Jobs',
      },
      {
        path: `${APP_BASE_URL}/wallet/withdraw-email-jobs`,
        icons: FaEnvelope,
        title: 'Withdraw Email Jobs',
      }

      // {
      //   title: 'Deposit Tracking',
      //   path: `${APP_BASE_URL}/wallet/deposit`,
      //   icons: RiLuggageDepositLine,
      // },
      // {
      //   title: 'Transfer Tracking',
      //   path: `${APP_BASE_URL}/wallet/transfer`,
      //   icons: BiTransferAlt,
      // },
    ],
  },

  // {
  //   title: 'PAYPAL CONFIG',
  //   path_prefix: 'paypal',
  //   icons: BiWallet,
  //   items: [
  //     {
  //       title: 'Deposit',
  //       path: `${APP_BASE_URL}/paypal/deposit`,
  //       icons: BsCurrencyExchange,
  //     },
  //     {
  //       title: 'Withdraw',
  //       path: `${APP_BASE_URL}/paypal/withdraw`,
  //       icons: BsCurrencyExchange,
  //     },
  //   ],
  // },
  // {
  //   title: 'LISTING MANAGE',
  //   path_prefix: 'listing',
  //   icons: BiWallet,
  //   items: [
  //     {
  //       title: 'Pending Request',
  //       path: `${APP_BASE_URL}/listing/pending`,
  //       icons: BsBookmark,
  //     },
  //     {
  //       title: 'Approve List',
  //       path: `${APP_BASE_URL}/listing/approved`,
  //       icons: BsCheck2Circle,
  //     },
  //   ],
  // },
  {
    title: 'PROFIT MANAGE',
    path_prefix: 'profit',
    icons: BiWallet,
    items: [
      {
        title: 'Dashboard',
        path: `${APP_BASE_URL}/profit/charts`,
        icons: BsBarChartSteps,
      },
      {
        title: 'Deposit Wallet',
        path: `${APP_BASE_URL}/profit/deposit/wallet`,
        icons: BsCurrencyExchange,
      },
      {
        title: 'Trade Wallet',
        path: `${APP_BASE_URL}/profit/trade/wallet`,
        icons: BsCurrencyExchange,
      },
      {
        title: 'History',
        path: `${APP_BASE_URL}/profit/history`,
        icons: BsBookmark,
      },
    ],
  },
  {
    title: 'BOTS MANAGE',
    path_prefix: 'profit',
    icons: BiWallet,
    items: [
      {
        title: 'Bots List',
        path: `${APP_BASE_URL}/bots/listInfo`,
        icons: BsBarChartSteps,
      },
      {
        title: 'Host',
        path: `${APP_BASE_URL}/bots/host`,
        icons: BsBarChartSteps,
      },
      {
        title: 'Balance',
        path: `${APP_BASE_URL}/bots/balance`,
        icons: BsBarChartSteps,
      },
      // {
      //   title: 'Bots Wallets',
      //   path: `${APP_BASE_URL}/bots/wallets`,
      //   icons: BsWalletFill,
      // },
    ],
  },
  // {
  //   title: 'TEAM MANAGE',
  //   path_prefix: 'team',
  //   icons: BiWallet,
  //   items: [
  //     {
  //       title: 'Add Member',
  //       path: `${APP_BASE_URL}/team/create`,
  //       icons: BsFillFileEarmarkPersonFill,
  //     },

  //     {
  //       title: 'Member List',
  //       path: `${APP_BASE_URL}/team/list`,
  //       icons:BsMicrosoftTeams,
  //     },
  //   ],
  // },
  // {
  //   title: 'AIRDROP MANAGE',
  //   path_prefix: 'airdrop',
  //   icons: BiWallet,
  //   items: [
  //     {
  //       title: 'List Airdrop',
  //       path: `${APP_BASE_URL}/airdrop`,
  //       icons: CiBoxList,
  //     },
  //     {
  //       title: 'Task',
  //       path: `${APP_BASE_URL}/airdrop/task`,
  //       icons: CiBoxList,
  //     },
  //   ],
  // },
  /*{
    title: 'LENDING MANAGE',
    path_prefix: 'lending',
    icons: BiWallet,
    items: [
      {
        title: 'Lending List',
        path: `${APP_BASE_URL}/lending/list`,
        icons: BsListNested,
      },
      {
        title: 'Member Lending',
        path: `${APP_BASE_URL}/lending/members`,
        icons: BsMicrosoftTeams,
      },

      {
        title: 'Withdraw Histories',
        path: `${APP_BASE_URL}/lending/withdraws`,
        icons: BsList,
      },
      {
        title: 'Pay Histories',
        path: `${APP_BASE_URL}/lending/pay-histories`,
        icons: BsList,
      },
      {
        title: 'Create Lending',
        path: `${APP_BASE_URL}/lending/create`,
        icons: BsCurrencyExchange,
      },
    ],
  },*/
  {
    title: 'CHECK USER',
    path_prefix: 'check-user',
    icons: BiWallet,
    items: [
      {
        title: 'Black list',
        path: `${APP_BASE_URL}/check-user/all`,
        icons: BsFillFileEarmarkPersonFill,
      },
      {
        title: 'Ip Black list',
        path: `${APP_BASE_URL}/check-user/ip/all`,
        icons: BsFillFileEarmarkPersonFill,
      },
      {
        title: 'Tele Member',
        path: `${APP_BASE_URL}/tele-members`,
        icons: BsTelegram,
      },
      {
        title: 'Discord Member',
        path: `${APP_BASE_URL}/discord-members`,
        icons: BsDiscord,
      },
    ],
  },
  {
    title: 'MARKET TIME',
    path_prefix: 'market-time',
    icons: BiSolidTimer,
    items: [
      {
        title: 'Hidden market',
        path: `${APP_BASE_URL}/market-time/all`,
        icons: BsFillBookmarkCheckFill,
      },
      {
        title: 'Meme market',
        path: `${APP_BASE_URL}/market-time/meme`,
        icons: BsFillBookmarkDashFill,
      },
    ],
  },
  /*   {
      title: 'SUBMIT LISTING',
      path_prefix: 'submit-listing',
      icons: FaWpforms,
      items: [
        {
          title: 'Listing',
          path: `${APP_BASE_URL}/listing`,
          icons: CiViewList,
        },
        {
          title: 'BlockchainType',
          path: `${APP_BASE_URL}/listing/blockchainType`,
          icons: LuNetwork,
        },
        {
          title: 'LisedPair',
          path: `${APP_BASE_URL}/listing/LisedPair`,
          icons: CiBoxList,
        },
      ],
    }, */
  {
    title: 'COIN LIST',
    path_prefix: 'coin-list',
    icons: FaWpforms,
    items: [
      {
        title: 'Coin List',
        path: `${APP_BASE_URL}/coin-list`,
        icons: CiViewList,
      },
      {
        title: 'Create Coin',
        path: `${APP_BASE_URL}/coin-list/create`,
        icons: LuNetwork,
      },
    ],
  },
  {
    title: 'REFERRAL',
    path_prefix: 'referral',
    icons: FaWpforms,
    items: [
      {
        title: 'Dashboard',
        path: `${APP_BASE_URL}/referral/dashboard`,
        icons: CiViewList,
      },
      {
        title: 'Commission Rate',
        path: `${APP_BASE_URL}/referral/config`,
        icons: BsGear,
      },
      {
        title: 'Reward Config',
        path: `${APP_BASE_URL}/referral/reward/config`,
        icons: CiViewList,
      },
      {
        title: 'Distribution Stats',
        path: `${APP_BASE_URL}/referral/distribution-stats`,
        icons: CiViewList,
      },
    ],
  },
  /*   {
      title: 'PUSH NOTIFICATION',
      path_prefix: 'push-notification',
      icons: FaBell,
      items: [
        {
          title: 'Users',
          path: `${APP_BASE_URL}/push-notification/users`,
          icons: MdPeopleOutline,
        },
        {
          title: 'Push Notification',
          path: `${APP_BASE_URL}/push-notification/push`,
          icons: MdOutlineSendToMobile,
        },
        {
          title: 'Push History',
          path: `${APP_BASE_URL}/push-notification/history`,
          icons: MdManageHistory,
        },
      ],
    }, */
  /*   {
      title: 'TELEGRAM EVENT',
      path_prefix: 'telegram-event',
      icons: FaTasks,
      items: [
        {
          title: 'Winners',
          path: `${APP_BASE_URL}/telegram-event/winners`,
          icons: MdPeopleOutline,
        },
      ],
    }, */
  {
    title: 'COMPETITION',
    path_prefix: 'competition',
    icons: GiChampions,
    items: [
      {
        title: 'Competition List',
        path: `${APP_BASE_URL}/competitions/list`,
        icons: CiViewList,
      },
      {
        title: 'Create competition',
        path: `${APP_BASE_URL}/competitions/create`,
        icons: IoMdAdd,
      },
    ],
  },
  {
    title: 'Email',
    path_prefix: 'email',
    icons: FaEnvelope,
    items: [
      {
        title: 'Dashboard',
        path: `${APP_BASE_URL}/email/dashboard`,
        icons: MdDashboard,
      },
      {
        title: 'Create Job',
        path: `${APP_BASE_URL}/email/create`,
        icons: MdDashboard,
      },
      {
        title: 'Email Recipient',
        path: `${APP_BASE_URL}/email/recipient-filter`,
        icons: MdList,
      },
      {
        title: 'Email Template',
        path: `${APP_BASE_URL}/email/template`,
        icons: MdCreateNewFolder,
      },
      {
        title: 'Email Cache',
        path: `${APP_BASE_URL}/email/cache`,
        icons: MdRemove,
      },
    ],
  },
];

export default ROUTES;
