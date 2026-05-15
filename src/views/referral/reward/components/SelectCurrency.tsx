//@ts-nocheck

import React, { memo, useCallback } from 'react';
import { Select, Space } from 'antd';
import { useFetchCurrencies } from '@/hooks/currencies';
import _toUpper from 'lodash/toUpper';

interface ISelectCurrencyProps {
  onChange: (value: string) => void;
}

const SelectCurrency: React.FC<ISelectCurrencyProps> = ({
  defaultCurrency,
  onChange,
}) => {
  const { data: currencies } = useFetchCurrencies();

  const handleChange = useCallback((e) => {
    onChange(e);
  }, []);

  return (
    <Space wrap>
      <Select
        style={{ width: 400 }}
        onChange={handleChange}
        options={currencies?.map((currency) => ({
          value: currency.id,
          label: _toUpper(currency.id),
        }))}
        // options={[
        //     { value: 'jack', label: 'Jack' },
        //     { value: 'lucy', label: 'Lucy' },
        //     { value: 'Yiminghe', label: 'yiminghe' },
        //     { value: 'disabled', label: 'Disabled', disabled: true },
        // ]}
      />
    </Space>
  );
};

export default memo(SelectCurrency);
