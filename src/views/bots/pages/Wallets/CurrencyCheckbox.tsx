import { Checkbox } from 'antd';
import { CheckboxChangeEvent } from 'antd/lib/checkbox';
import React, { FC, useCallback } from 'react';

interface CurrencyCheckboxProps {
  currencyIds: string[];
  hidenCurrencies: string[];
  handleCheckboxChange: (currencyId: string, isCheck: boolean) => void;
}

export const CurrencyCheckbox: FC<CurrencyCheckboxProps> = ({
  currencyIds,
  hidenCurrencies,
  handleCheckboxChange,
}) => {
  const onChange = useCallback((currency: string, e: CheckboxChangeEvent) => {
    handleCheckboxChange(currency, e.target.checked);
  }, []);

  return (
    <div>
      {currencyIds.map((currency) => (
        <Checkbox
          checked={hidenCurrencies.includes(currency) === false}
          onChange={(e) => onChange(currency, e)}
        >
          {currency?.toUpperCase()}
        </Checkbox>
      ))}
    </div>
  );
};
