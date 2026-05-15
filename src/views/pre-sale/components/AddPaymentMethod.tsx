import { useAddPaymenthod } from '@/hooks/pre-sale/usePaymentMethod';
import { Alert, Button, Card, Input, notification, Spin } from 'antd';
import React, { useCallback } from 'react';

interface AddPaymentMethodProps {
  refetch: () => void;
  projectId: number;
  hasPaymentMethod: boolean;
}

export const AddPaymentMethod: React.FC<AddPaymentMethodProps> = ({
  refetch,
  projectId,
  hasPaymentMethod,
}) => {
  const [newPaymentMethod, setNewPaymentMethod] = React.useState<string>('');

  const createPaymentMethodMutation = useAddPaymenthod();

  const handleAddPaymentMethod = useCallback(() => {
    createPaymentMethodMutation.mutate(
      {
        projectId,
        currencyId: newPaymentMethod,
      },
      {
        onSuccess: () => {
          refetch();
          setNewPaymentMethod('');
          notification.success({
            message: 'Successfully added payment method',
          });
        },
        onError: (error: any) => {
          notification.error({
            message: error?.message,
          });
          setNewPaymentMethod('');
        },
      }
    );
  }, [createPaymentMethodMutation, newPaymentMethod, projectId, refetch]);

  return (
    <Spin spinning={createPaymentMethodMutation.isLoading}>
      {!hasPaymentMethod && (
        <Alert className='mb-3' message='❌ Project need add Payment Method!' type='error' />
      )}
      <Card title='Add Payment Method'>
        <div className='d-flex gap-3'>
          <Input
            value={newPaymentMethod}
            onChange={(e) => setNewPaymentMethod(e.target.value)}
          />
          <Button type='primary' onClick={handleAddPaymentMethod}>
            Add Payment Method
          </Button>
        </div>
      </Card>
    </Spin>
  );
};
