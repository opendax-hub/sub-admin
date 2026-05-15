import React, { useEffect, useMemo, useState } from 'react';
import WalletTable from './containers/WalletTable';
import { useGetProducts } from '@/hooks/earn/products/useAdminProducts';
import { Card, Tabs } from 'antd';
import { useParams } from 'react-router-dom';

const WalletList = () => {
  const { currency = '' } = useParams();
  const [activeKey, setActiveKey] = useState(currency);
  const { data: productsData, isLoading } = useGetProducts(1, 1000);
  const products = useMemo(() => productsData?.data ?? [], [productsData]);

  useEffect(() => {
    const product = products.find(
      (product) => product.currencyId.toLowerCase() === currency.toLowerCase()
    );

    if (product) {
      setActiveKey(product.currencyId);
    }
  }, [currency, products]);

  return (
    <Card loading={isLoading} className='w-full'>
      <Tabs
        activeKey={activeKey ?? products[0]?.currencyId}
        onChange={(key) => setActiveKey(key)}
        items={products.map((product) => ({
          label: (
            <div className='flex items-center gap-2'>
              <img
                src={product.iconUrl}
                alt={product.currencyId}
                className='w-4 h-4'
              />
              <span>{product.currencyId}</span>
            </div>
          ),
          key: product.currencyId,
          children:
            activeKey === product.currencyId ? (
              <WalletTable
                key={product.currencyId}
                currency={product.currencyId.toLowerCase()}
              />
            ) : null,
        }))}
      />
    </Card>
  );
};

export default WalletList;
