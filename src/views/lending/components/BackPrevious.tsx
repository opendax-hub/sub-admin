import { memo } from 'react';
import { ArrowLeftOutlined } from '@ant-design/icons';
import useAppNavigate from 'hooks/navigate/useAppNavigate';

const BackPrevious = () => {
  const navigate = useAppNavigate();
  return (
    <div className='m-2'>
      <span className='text-gray-600 font-bold' onClick={() => navigate(-1)}>
        <ArrowLeftOutlined style={{ fontSize: 20 }} />
      </span>
      <span className=' text-gray-600 font-bold pl-6'>BACK</span>
    </div>
  );
};
export default memo(BackPrevious);
