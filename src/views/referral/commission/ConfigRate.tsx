import React, { memo, useCallback, useState } from 'react';
import { Form, InputNumber, Button, Alert } from 'antd';

const ConfigRate = () => {
  const [commissionRate, setCommissionRate] = useState(null);
  const [errors, setErrors] = useState({ commissionRate: '', referralRate: '' });
  const [submitted, setSubmitted] = useState(false);

  const validateRate = useCallback((rate: number) => {
    return rate >= 0 && rate <= 1;
  }, []);

  const handleSubmit = useCallback(() => {
    const newErrors = {
      commissionRate: '',
      referralRate: '',
    };

    if (!validateRate(Number(commissionRate))) {
      newErrors.commissionRate = 'Commission Rate must be between 0 and 1';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // Process the valid form data
      setSubmitted(true);
    } else {
      setSubmitted(false);
    }
  }, [commissionRate, validateRate]);

  return (
    <div style={{ padding: 24, maxWidth: 600, margin: '0 auto' }}>
      <h1>Config Rate Page</h1>
      <Form layout="vertical" onFinish={handleSubmit} >
        <Form.Item
          label="Commission Rate"
          validateStatus={errors.commissionRate ? 'error' : ''}
          help={errors.commissionRate || ''}
        >
          <InputNumber
            min={0}
            max={1}
            step={0.01}
            value={commissionRate}
            // @ts-ignore
            onChange={(value) => setCommissionRate(value)}
            style={{ width: '100%' }}
          />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">
            Submit
          </Button>
        </Form.Item>
      </Form>
      {submitted && (
        <Alert message="Rates submitted successfully!" type="success" showIcon style={{ marginTop: 16 }} />
      )}
    </div>
  );
};

export default memo(ConfigRate);
