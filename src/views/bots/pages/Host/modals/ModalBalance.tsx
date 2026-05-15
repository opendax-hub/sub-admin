import React, { useCallback } from 'react';
import { Button, Modal, Table } from 'antd';
import Style from './style'; // Ensure that Style is properly defined
import { BiRefresh } from 'react-icons/bi';
import { useGetHostBalance } from '@/hooks/bot/hooks/host/useGetBalance';
import { getDefaultProfitHostId } from '@/views/bots/helpers';

interface ModalBalanceProps {
  open: boolean;
  handleCancel?: () => void;
}

const ModalBalance: React.FC<ModalBalanceProps> = ({
  open,
  handleCancel,
  ...rest
}) => {
  const hostId = getDefaultProfitHostId();
  const { data, isLoading, refetch } = useGetHostBalance(hostId);

  const BalanceData = data?.map((item) => {
    return {
      ...item,
      currencyId: (
        <div className='flex items-center gap-3'>
          <img width={30} height={30} src={item?.iconUrl} />
          <span>{item?.currencyId.toUpperCase()}</span>
        </div>
      ),
    };
  });

  const handleReset = useCallback(() => {
    refetch();
  }, []);
  return (
    <Style>
      <Modal
        visible={open}
        title={`Uid: ${hostId}`}
        onCancel={handleCancel}
        className='col-10'
        footer
        {...rest}
      >
        <div className='table__header d-flex items-center justify-between'>
          <h4>Total:{data?.length} </h4>
          <Button
            type='primary'
            size='small'
            className='d-flex gap-1 justify-content-center align-items-center'
            onClick={handleReset}
          >
            <BiRefresh fontSize='1.2rem' /> Reset
          </Button>
        </div>
        <Table
          columns={blanceColumns}
          loading={isLoading}
          dataSource={BalanceData}
          pagination={{
            pageSize: 8,
          }}
        />
      </Modal>
    </Style>
  );
};
const blanceColumns = [
  {
    title: 'Currency',
    dataIndex: 'currencyId',
    key: 'currencyId',
  },
  {
    title: 'Balance',
    dataIndex: 'balance',
    key: 'balance',
  },
];
export default ModalBalance;
