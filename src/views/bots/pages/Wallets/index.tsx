//@ts-nocheck

import { useGetBotWallets } from '@/hooks/bot/hooks/bots/useGetBotWallets';
import { Table } from 'antd';
import React, { useCallback, useMemo, useState } from 'react';
import { WalletCell } from './WalletCell';
import { Checkbox, ConfigProvider, Radio } from 'antd';
import { CurrencyCheckbox } from './CurrencyCheckbox';
import { LOCAL_HIDDEN_CURRENCIES } from '../../constants/localstorage';

const BotsWallets: React.FC<any> = (props) => {
  const { data } = useGetBotWallets();
  const [hiddenCurrencies, setHiddenCurrencies] = useState(
    localStorage.getItem(LOCAL_HIDDEN_CURRENCIES)?.split(',') || []
  );

  const currencies = useMemo(() => data?.currencies || [], [data]);
  const currenciesIds = useMemo(
    () => currencies.map(({ id }) => id),
    [currencies]
  );
  const bots = useMemo(() => data?.botWallets || [], [data]);

  const columns = useMemo(
    () => [
      {
        title: 'UID',
        dataIndex: 'uid',
        key: 'uid',
      },
      ...currencies
        .filter(({ id }) => !hiddenCurrencies.includes(id))
        .map(({ id }) => ({
          title: `${id?.toUpperCase() || ''}`,
          dataIndex: id,
          key: id,
        })),
    ],
    [currencies, hiddenCurrencies]
  );

  const rows = useMemo(() => {
    return bots.map((bot) => {
      const keys = columns.map(({ key }) => key);

      let row = {
        key: bot.uid,
        uid: bot.uid,
      };

      keys.slice(1).forEach((key) => {
        const currency = bot.wallets.find(
          (wallet) => wallet.currencyId.toLowerCase() === key.toLowerCase()
        );

        row = {
          ...row,
          [key]: (
            <WalletCell
              initBalance={currency?.initBalance || 0}
              currentBalance={currency?.currentBalance || 0}
            />
          ),
        };
      });
      return row;
    });
  }, [bots]);

  const handleCheckboxChange = useCallback(
    (currencyId: string, isCheck: boolean) => {
      setHiddenCurrencies((prevHiddenCurrencies) => {
        const newHiddenCurrencies = isCheck
          ? prevHiddenCurrencies.filter((id) => id !== currencyId)
          : [...prevHiddenCurrencies, currencyId];

        localStorage.setItem(
          LOCAL_HIDDEN_CURRENCIES,
          newHiddenCurrencies.join(',')
        );
        return newHiddenCurrencies;
      });
    },
    []
  );

  return (
    <div>
      <div>
        <CurrencyCheckbox
          currencyIds={currenciesIds}
          hidenCurrencies={hiddenCurrencies}
          handleCheckboxChange={handleCheckboxChange}
        />
      </div>
      <div className='mt-3'>
        <Table dataSource={rows} columns={columns} />
      </div>
    </div>
  );
};

export default BotsWallets;
