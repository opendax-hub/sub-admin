import { AdminProduct } from '@/hooks/stake/admin/products';
import { Button, Form, Input, InputNumber, Select, Row, Col } from 'antd';
import { useEffect } from 'react';
import { useFetchCurrencies } from '@/hooks/currencies/list/useFetchCurrencies';
import { format } from 'date-fns';

export type ProductFormValues = Partial<AdminProduct>;

interface ProductFormProps {
  initialValues?: ProductFormValues;
  loading?: boolean;
  onSubmit: (values: ProductFormValues) => void;
}

const ProductForm = ({ initialValues, loading, onSubmit }: ProductFormProps) => {
  const [form] = Form.useForm<ProductFormValues>();
  const { data: currencies, isLoading: currenciesLoading } = useFetchCurrencies();

  // lock kind by default (and keep any provided initial values)
  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue(initialValues);
    } else {
      form.setFieldValue('kind', 'locked');
    }
  }, [initialValues, form]);

  const buildCode = (currencyId?: string, lockDays?: number, aprBase?: number) => {
    if (!currencyId || !lockDays || aprBase === undefined || aprBase === null) return '';
    const currency = String(currencyId).toUpperCase();
    const lockPart = `${lockDays}D`;
    const aprPart = Number(aprBase); // e.g. 5.500
    return `${currency}_${lockPart}_${aprPart}_${format(new Date(), 'yyyyMMddHHmmss')}`;
  };

  // Watch the 3 inputs that drive the auto code
  const currencyId = Form.useWatch('currencyId', form) as string | undefined;
  const lockDays   = Form.useWatch('lockDays', form) as number | undefined;
  const aprBase    = Form.useWatch('aprBase', form) as number | undefined;

  // Keep `code` in sync with watched values (and when initialValues land)
  // Only auto-generate code when creating new products, not when editing
  useEffect(() => {
    if (!initialValues) {
      const nextCode = buildCode(currencyId, lockDays, aprBase);
      form.setFieldValue('code', nextCode);
    }
  }, [currencyId, lockDays, aprBase, form, initialValues]);

  const handleFinish = (values: ProductFormValues) => {
    if (Number(values.maxAmount) === 0) {
      delete values.maxAmount;
    }

    onSubmit(values);
  };

  return (
    <Form
      layout="vertical"
      form={form}
      onFinish={handleFinish}
      initialValues={initialValues}
    >
      <Row gutter={[16, 0]}>
        <Col xs={24} md={12}>
          <Form.Item 
            name="code" 
            label="Code (Auto-generated)"
            tooltip="Product code is automatically generated based on currency, lock days, and APR. Format: CURRENCY_LOCKDAYS_APR (e.g., BTC_30D_5.500)"
          >
            <Input 
              readOnly 
              placeholder="Auto-generated from currency, lock days, APR" 
              disabled={true}
            />
          </Form.Item>

          <Form.Item
            name="currencyId"
            label="Currency"
            tooltip="Select the cryptocurrency for this staking product. This determines the asset users will stake."
            rules={[{ required: true, message: 'Currency is required' }]}
          >
            <Select
              placeholder="Select currency"
              loading={currenciesLoading}
              disabled={!!initialValues}
              showSearch
              optionFilterProp="children"
              filterOption={(input, option) => {
                const id = String(option?.value || '').toLowerCase();
                return id.includes(input.toLowerCase());
              }}
              options={currencies?.map((c) => ({
                label: (
                  <div className="flex items-center gap-2">
                    <img
                      src={c.icon_url}
                      alt={c.id}
                      className="w-5 h-5 rounded-full"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <span>{c.id.toUpperCase()}</span>
                  </div>
                ),
                value: c.id.toLowerCase(),
              }))}
            />
          </Form.Item>

          <Form.Item 
            name="kind" 
            label="Kind"
            tooltip="Staking product type. Currently only 'Locked' staking is supported, where users must lock their tokens for a specific period."
          >
            <Select disabled value="locked" options={[{ label: 'Locked', value: 'locked' }]} />
          </Form.Item>

          {/* Lock days only for locked kind (we force locked anyway) */}
          <Form.Item
            name="lockDays"
            label="Lock Days"
            tooltip="Number of days users must lock their tokens before they can unstake. Minimum 1 day."
            rules={[{ required: true, message: 'Lock days required for locked kind' }]}
          >
            <InputNumber min={1} className="w-full" />
          </Form.Item>

          {/* Cliff Days removed */}

          <Form.Item 
            name="hostUid" 
            label="Host UID"
            tooltip="The UID of the host who manages this staking product. This identifies the entity responsible for the product."
            rules={[{ required: true, message: 'Host UID is required' }]}
          >
            <Input placeholder="Enter host UID" />
          </Form.Item>

          <Form.Item 
            name="status" 
            label="Status" 
            tooltip="Product status determines if users can interact with this staking product. Active = available, Paused = temporarily disabled, Archived = permanently disabled."
            rules={[{ required: true }]}
          >
            <Select
              options={[
                { label: 'Active', value: 'active' },
                { label: 'Paused', value: 'paused' },
                { label: 'Archived', value: 'archived' },
              ]}
            />
          </Form.Item>
        </Col>

        <Col xs={24} md={12}>
          <Form.Item 
            name="poolSize" 
            label="Pool Size"
            tooltip="The total size of the staking pool for this product. This represents the maximum amount that can be staked across all users."
            rules={[{ required: true, message: 'Pool size is required' }]}
          >
            <InputNumber 
              className="w-full" 
              min={0} 
              step={1} 
              precision={6} 
              placeholder="e.g., 1000000" 
            />
          </Form.Item>

          <Form.Item 
            name="aprBase" 
            label="APR Base (%)" 
            tooltip="Annual Percentage Rate (APR) for this staking product. This is the annual return users will earn on their staked tokens."
            rules={[{ required: true }]}
          >
            <InputNumber className="w-full" min={0} step={0.001} precision={3} placeholder="e.g., 5.500" />
          </Form.Item>

          <Form.Item 
            name="hostUid" 
            label="Host UID" 
            tooltip="The UID of the host of this staking product. This is the UID of the host of this staking product."
            rules={[{ required: true }]}
          >
            <Input className="w-full" placeholder="eg, ID1234567890" />
          </Form.Item>

          <Form.Item 
            name="poolSize" 
            label="Pool Size" 
            tooltip="The total amount of tokens in the pool. This is the total amount of tokens that can be staked in this staking product."
            rules={[{ required: true }]}
          >
            {/* Use number to avoid string parsing edge cases */}
            <InputNumber className="w-full" min={0} step={0.001} precision={3} placeholder="e.g., 100" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item 
                name="minAmount" 
                label="Min Amount"
                rules={[{ required: true, message: 'Min amount is required' }]}
                tooltip="Minimum amount users must stake to participate in this staking product. Leave empty for no minimum limit."
              >
                <InputNumber min={0} step={1} precision={6} className="w-full" placeholder="e.g., 0.01" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item 
                name="maxAmount" 
                label="Max Amount"
                tooltip="Maximum amount users can stake in this staking product. Leave empty for no maximum limit."
              >
                <InputNumber min={0} step={1} precision={0} className="w-full" placeholder="e.g., 100" />
              </Form.Item>
            </Col>
          </Row>
        </Col>
      </Row>

      <div className="flex gap-2">
        <Button htmlType="submit" type="primary" loading={loading}>
          Save
        </Button>
      </div>
    </Form>
  );
};

export default ProductForm;
