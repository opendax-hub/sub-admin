import { CoinBonuse, PreSaleProject } from '@/hooks/pre-sale/types/pre-sale';
import React, { useCallback, useEffect, useState } from 'react';
import {
  Steps,
  Table,
  Button,
  Modal,
  Form,
  InputNumber,
  notification,
  Spin,
} from 'antd';
import { useUpdateBonus } from '@/hooks/pre-sale/useUpdateBonus';
import { formatDistance } from 'date-fns';
import { toUpper } from 'lodash';

interface CoinBonusProps {
  projectId: number;
  projectToken: string;
  bonusList: CoinBonuse[];
  refetch: () => void;
}

export const CoinBonus: React.FC<CoinBonusProps> = ({
  bonusList: initialBonusList,
  projectId,
  projectToken,
  refetch,
}) => {
  const [bonusList, setBonusList] = useState<CoinBonuse[]>(initialBonusList);
  const [editing, setEditing] = useState(false);
  const [isModelCreateNewBonus, setModalCreateNewBonus] = useState(false);
  const [isModalEditBonus, setModalEditBonus] = useState(false);

  const updateBonusMutation = useUpdateBonus();

  const formatDate = useCallback((value: string) => {
    try {
      if (!value) return 'N/A';
      const date = new Date(value);
      if (isNaN(date.getTime())) return 'Invalid date';
      return formatDistance(date, new Date(), { addSuffix: true });
    } catch (error) {
      console.error('Error formatting date:', error);
      return 'Invalid date';
    }
  }, []);

  const [form] = Form.useForm();

  const columns = [
    {
      title: 'Bonus ID',
      dataIndex: 'bonusId',
      key: 'bonusId',
      render: (value: number) => (value === 0 ? 'NEW' : value),
    },
    {
      title: 'Min Amount',
      dataIndex: 'minAmount',
      key: 'minAmount',
    },
    {
      title: 'Max Amount',
      dataIndex: 'maxAmount',
      key: 'maxAmount',
      render: (value: number | undefined) => value ?? '∞',
    },
    {
      title: 'Bonus Percentage',
      dataIndex: 'bonusPercentage',
      key: 'bonusPercentage',
      render: (value: number | undefined) => (value ? `${value}%` : 'N/A'),
    },
    {
      title: 'Fixed Bonus',
      dataIndex: 'fixedBonus',
      key: 'fixedBonus',
      render: (value: number | undefined) => value ?? 'N/A',
    },
    {
      title: 'Updated At',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      render: formatDate,
    },
    {
      title: 'Action',
      key: 'action',
      render: (_: any, record: CoinBonuse) => (
        <span>
          <Button
            type='link'
            onClick={() => {
              form.setFieldsValue(record);
              setModalEditBonus(true);
            }}
          >
            Edit
          </Button>
          <Button
            type='link'
            danger
            onClick={() => {
              setBonusList(
                bonusList.filter((bonus) => bonus.bonusId !== record.bonusId)
              );
            }}
          >
            Delete
          </Button>
        </span>
      ),
    },
  ];

  useEffect(() => {
    setBonusList(initialBonusList);
  }, [initialBonusList]);

  const handleCreateBonus = useCallback(
    (values: Omit<CoinBonuse, 'bonusId'>) => {
      const newBonus: CoinBonuse = {
        bonusId: 0,
        ...values,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setBonusList([...bonusList, newBonus]);
      setModalCreateNewBonus(false);
      form.resetFields();
    },
    [bonusList, form]
  );

  const handleUpdateBonus = useCallback(
    (values: CoinBonuse) => {
      const updatedBonusList = bonusList.map((bonus) =>
        bonus.bonusId === values.bonusId ? values : bonus
      );

      setBonusList(updatedBonusList);
      setModalEditBonus(false);
      form.resetFields();
    },
    [bonusList, form]
  );

  const saveBonus = useCallback(() => {
    updateBonusMutation.mutateAsync(
      {
        projectId: projectId,
        bonusList,
      },
      {
        onSuccess: () => {
          notification.success({ message: 'Bonus updated successfully' });
          setBonusList([]);
          refetch();
        },
        onError: (error: any) => {
          notification.error({ message: error?.message });
        },
      }
    );
  }, [bonusList, projectId, refetch, updateBonusMutation]);

  return (
    <Spin spinning={updateBonusMutation.isLoading}>
      {/* Toggle View Button */}
      <div style={{ marginBottom: 16 }}>
        <Button
          type='primary'
          onClick={() => setEditing(!editing)}
          style={{ marginRight: 8 }}
        >
          {editing ? 'View Steps' : 'Edit as Table'}
        </Button>
      </div>

      {/* Table or Steps View */}
      {editing ? (
        <>
          <Table
            dataSource={[...bonusList].sort(
              (a, b) => a.minAmount - b.minAmount
            )}
            columns={columns}
            rowKey='bonusId'
            pagination={{ pageSize: 5 }}
          />

          <div className='d-flex gap-3'>
            <Button type='primary' onClick={() => setModalCreateNewBonus(true)}>
              + Create New Bonus
            </Button>
            <Button type='primary' onClick={saveBonus}>
              Save Changes
            </Button>
            <Button
              type='default'
              onClick={() => {
                setBonusList(initialBonusList);
                setEditing(false);
              }}
            >
              Cancel
            </Button>
          </div>
        </>
      ) : (
        <Steps
          direction='vertical'
          current={-1}
          items={bonusList
            .sort((a, b) => a.minAmount - b.minAmount)
            .map(
              ({
                bonusId,
                minAmount,
                maxAmount,
                bonusPercentage,
                fixedBonus,
              }) => ({
                title: (
                  <strong style={{ color: bonusPercentage || fixedBonus ? 'black' : 'red' }}>
                    Bonus Range: {minAmount} {toUpper(projectToken)} - {maxAmount ?? '∞'} {toUpper(projectToken)}
                    {!bonusPercentage && !fixedBonus && ' (No Bonus)'}
                  </strong>
                ),
                description: (
                  <div>
                    {bonusPercentage && (
                      <p>
                        <strong>Bonus Percentage:</strong> {bonusPercentage}%
                      </p>
                    )}
                    {fixedBonus && (
                      <p>
                        <strong>Fixed Bonus:</strong> +{fixedBonus} {toUpper(projectToken)}
                      </p>
                    )}
                  </div>
                ),
              })
            )}
        />
      )}

      <Modal
        title={isModalEditBonus ? 'Edit Bonus' : 'Create New Bonus'}
        open={isModelCreateNewBonus || isModalEditBonus}
        onCancel={() =>
          isModelCreateNewBonus
            ? setModalCreateNewBonus(false)
            : setModalEditBonus(false)
        }
        onOk={() => form.submit()}
      >
        <Form
          form={form}
          layout='vertical'
          onFinish={isModalEditBonus ? handleUpdateBonus : handleCreateBonus}
          initialValues={{
            bonusId: 0,
            maxAmount: undefined,
            bonusPercentage: undefined,
            fixedBonus: undefined,
          }}
        >
          <Form.Item name='bonusId' hidden>
            <InputNumber />
          </Form.Item>
          <Form.Item
            label='Min Amount'
            name='minAmount'
            rules={[{ required: true, message: 'Min Amount is required' }]}
          >
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            label='Max Amount'
            name='maxAmount'
            rules={[
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || value > getFieldValue('minAmount')) {
                    return Promise.resolve();
                  }
                  return Promise.reject(
                    new Error('Max Amount must be larger than Min Amount')
                  );
                },
              }),
            ]}
          >
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label='Bonus Percentage' name='bonusPercentage'>
            <InputNumber min={0} max={100} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label='Fixed Bonus' name='fixedBonus'>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </Spin>
  );
};
