import { Card, message } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import ProductForm, { ProductFormValues } from './ProductForm';
import { useGetAdminProduct, useUpdateAdminProduct } from '@/hooks/stake/admin/products';
import { APP_BASE_URL } from '@/constants';

const EditProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { data, isLoading: loadingProduct } = useGetAdminProduct(id);
  const { mutate, isLoading } = useUpdateAdminProduct();

  const handleSubmit = (values: ProductFormValues) => {
    if (!id) return;
    mutate({ id, body: values }, {
      onSuccess: () => {
        message.success('Product updated');
        navigate(`${APP_BASE_URL}/stake/products`);
      },
    });
  };

  return (
    <Card title={`Edit Staking Product #${id}`} loading={loadingProduct}>
      <ProductForm initialValues={data} onSubmit={handleSubmit} loading={isLoading} />
    </Card>
  );
};

export default EditProduct;


