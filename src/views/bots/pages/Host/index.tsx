//@ts-nocheck

import { useGetHostTranferStats } from '@/hooks/bot/hooks/host/useGetHostTranferStats';
import React, { memo, useCallback, useState } from 'react';
import { Tag, Segmented, Table, Button } from 'antd';
import { TransferStats } from '@/hooks/bot/model/host-stats';
import { format } from 'date-fns';
import ModalBalance from './modals/ModalBalance';
import { BiChart } from 'react-icons/bi';

const BotsLiquidHost = () => {
  const { data } = useGetHostTranferStats();
  const { stats, dates } = data || { stats: [], dates: [] };

  const [value, setValue] = React.useState<string | number>(
    dates[0] ?? 'Today'
  );
  const [modal, setModal] = useState<boolean>(false);
  const handleModalToggle = useCallback(() => {
    setModal(!modal);
  }, [modal]);
  const rows = stats
    .map((stat: TransferStats) => {
      let stats;
      const receive = stat?.receive?.[value] || 0;
      const send = stat?.send?.[value] || 0;

      if (receive > send) {
        stats = <Tag color='#87d068'>{'>'}</Tag>;
      } else if (receive < send) {
        stats = <Tag color='#f50'>{'<'}</Tag>;
      } else {
        stats = <Tag color='#108ee9'>{'='}</Tag>;
      }

      return {
        ...stat,
        key: stat.currencyId,
        currencyId: (
          <div className='d-flex items-center gap-2'>
            {stat?.iconUrl && (
              <img width='30' src={stat.iconUrl} alt={stat.currencyId} />
            )}
            <span>{stat?.currencyId?.toUpperCase()}</span>
          </div>
        ),
        receive: receive,
        send: send,
        stats,
      };
    })
    .filter(
      (stat: TransferStats) => Boolean(stat?.receive) || Boolean(stat?.send)
    );

  return (
    <div>
      <div className='d-flex items-center justify-between my-2'>
        <h4>Today: {format(new Date(), 'dd/MM/yyyy')}</h4>
        <Button
          type='primary'
          className='d-flex gap-1 justify-content-center align-items-center'
          onClick={handleModalToggle}
        >
          <BiChart fontSize='1.25rem' /> Balance
        </Button>
      </div>
      <Segmented
        size='large'
        block
        options={dates}
        value={value}
        onChange={setValue}
      />
      <Table
        pagination={false}
        columns={columns}
        dataSource={rows}
        bordered
        loading={false}
      />

      <ModalBalance open={modal} handleCancel={handleModalToggle} />
    </div>
  );
};

export default memo(BotsLiquidHost);

const columns = [
  {
    title: 'Currency',
    dataIndex: 'currencyId',
    key: 'currencyId',
  },
  {
    title: 'Receive',
    dataIndex: 'receive',
    key: 'receive',
  },
  {
    title: 'Stats',
    key: 'stats',
    dataIndex: 'stats',
  },
  {
    title: 'Send',
    key: 'send',
    dataIndex: 'send',
  },
];
