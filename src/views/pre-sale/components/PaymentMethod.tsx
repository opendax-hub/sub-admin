import React, { useCallback, useMemo, useState } from 'react';
import { Card, Button, Space, notification, Spin, Badge } from 'antd';
import {
  useDeletePaymentMethod,
  useUpdatePaymentMethod,
} from '@/hooks/pre-sale/usePaymentMethod';

interface PaymentMethodProps {
  method: {
    methodId: number;
    paymentToken: string;
    paymentIcon: string;
    disabled: number;
  };
  refetch: () => void;
}

const TOTAL_CLICK_TO_DELETE = 5;

const PaymentMethod: React.FC<PaymentMethodProps> = ({ method, refetch }) => {
  const [deleteClickCount, setDeleteClickCount] = useState(0);
  const updatePaymentMethodMutation = useUpdatePaymentMethod();
  const deletePaymentMethodMutation = useDeletePaymentMethod();

  const buttonDisabled = useMemo(() => {
    return deletePaymentMethodMutation.isLoading || updatePaymentMethodMutation.isLoading;
  }, [deletePaymentMethodMutation.isLoading, updatePaymentMethodMutation.isLoading]);

  const deletePaymentMethod = useCallback(() => {
    if (deleteClickCount < TOTAL_CLICK_TO_DELETE - 1) {
      setDeleteClickCount(deleteClickCount + 1);
      return;
    }

    setDeleteClickCount(0);
    deletePaymentMethodMutation.mutateAsync(
      {
        methodId: method.methodId,
      },
      {
        onSuccess: () => {
          notification.success({
            message: 'Successfully deleted payment method',
          });
          refetch();
        },
      }
    );
  }, [deleteClickCount, deletePaymentMethodMutation, method.methodId, refetch]);

  const updatePaymentMethod = useCallback(() => {
    updatePaymentMethodMutation.mutateAsync(
      {
        methodId: method.methodId,
        disabled: method.disabled === 1 ? 0 : 1,
      },
      {
        onSuccess: () => {
          notification.success({
            message: 'Successfully updated payment method',
          });
          refetch();
        },
      }
    );
  }, [method.disabled, method.methodId, refetch, updatePaymentMethodMutation]);

  return (
    <Spin
      spinning={
        deletePaymentMethodMutation.isLoading ||
        updatePaymentMethodMutation.isLoading
      }
    >
      <Card
        title={
          <Space>
            <img
              src={method.paymentIcon}
              alt={method.paymentToken}
              style={{ width: 24, height: 24 }}
            />
            {method.paymentToken.toUpperCase()}
            <Badge

              status={method.disabled === 1 ? 'error' : 'success'}
              text={method.disabled === 1 ? 'Disabled' : 'Enabled'}
            />
          </Space>
        }
        extra={
          <div className='d-flex gap-3'>
            <Button disabled={buttonDisabled} type='primary' onClick={updatePaymentMethod}>
              {method.disabled === 1 ? 'Enable' : 'Disable'}
            </Button>
            <Button type='primary' disabled={buttonDisabled} danger onClick={deletePaymentMethod}>
              Delete (Click {TOTAL_CLICK_TO_DELETE - deleteClickCount} times to delete)
            </Button>
          </div>
        }
      >
      
      </Card>
    </Spin>
  );
};

export default PaymentMethod;
