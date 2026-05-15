import { Card, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import ProductForm, { ProductFormValues } from './ProductForm';
import { useCreateAdminProduct } from '@/hooks/stake/admin/products';
import { APP_BASE_URL } from '@/constants';

const CreateProduct = () => {
  const navigate = useNavigate();
  const { mutate, isLoading } = useCreateAdminProduct();

  const handleSubmit = (values: ProductFormValues) => {
    mutate(values, {
      onSuccess: () => {
        message.success('Product created');
        navigate(`${APP_BASE_URL}/stake/products`);
      },
    });
  };

  return (
    <Card title='Create Staking Product'>
      <ProductForm onSubmit={handleSubmit} loading={isLoading} />
    </Card>
  );
};

export default CreateProduct;


