import { Button } from 'antd';
import { FC, useCallback } from 'react';
import { ArrowDownOutlined, ArrowUpOutlined } from '@ant-design/icons';

interface WalletCellProps {
  initBalance: number;
  currentBalance: number;
}

export const WalletCell: FC<WalletCellProps> = ({
  initBalance,
  currentBalance,
}) => {
  const onClick = useCallback(() => {}, []);

  if (!Number(initBalance) || !Number(currentBalance)) return null;

  return (
    <Button
      icon={
        currentBalance > initBalance ? (
          <ArrowUpOutlined />
        ) : (
          <ArrowDownOutlined />
        )
      }
      loading={false}
      onClick={onClick}
    >
      {currentBalance?.toFixed(2)} / {initBalance?.toFixed(2)}
    </Button>
  );
};
