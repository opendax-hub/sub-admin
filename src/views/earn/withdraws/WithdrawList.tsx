import React, { useEffect, useMemo, useState } from 'react';
import EarnWithdrawTable from './containers/EarnWithdrawTable';
import { useGetProducts } from '@/hooks/earn/products/useAdminProducts';
import { Card, Tabs, Tag } from 'antd';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { APP_BASE_URL } from '@/constants';

const WithdrawList = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currency = useMemo(
    () => searchParams.get('currency') ?? '',
    [searchParams]
  );
  const uid = useMemo(() => searchParams.get('uid') ?? '', [searchParams]);

  const [activeKey, setActiveKey] = useState(currency ?? '');
  const { data: productsData, isLoading } = useGetProducts(1, 1000);
  const products = useMemo(() => productsData?.data ?? [], [productsData]);

  useEffect(() => {
    if (!activeKey) {
      setActiveKey(
        currency?.toLowerCase() ?? products[0]?.currencyId?.toLowerCase()
      );
    }
  }, [activeKey, currency, products]);

  return (
    <Card loading={isLoading} className='w-full'>
      <Tabs
        defaultActiveKey={activeKey}
        activeKey={activeKey}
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
          key: product?.currencyId?.toLowerCase(),
          children:
            activeKey?.toLowerCase() === product?.currencyId?.toLowerCase() ? (
              <>
                <div className='mb-3'>
                  {uid && (
                    <Tag
                      closable={true}
                      key={uid}
                      onClose={() =>
                        navigate(
                          `/${APP_BASE_URL}/earn/withdraws?currency=${currency}`
                        )
                      }
                    >
                      UID: {uid}
                    </Tag>
                  )}
                </div>
                <EarnWithdrawTable
                  key={product?.currencyId?.toLowerCase()}
                  currency={product?.currencyId?.toLowerCase()}
                  uid={uid}
                />
              </>
            ) : null,
        }))}
      />
    </Card>
  );
};

export default WithdrawList;
