import { APP_BASE_URL } from '@/constants';
import { ArrowLeftOutlined } from '@ant-design/icons';
import useAppNavigate from 'hooks/navigate/useAppNavigate';

const BackToList = () => {
  const navigate = useAppNavigate();
  return (
    <div>
      <span
        className='text-gray-600 font-bold'
        onClick={() =>
          navigate(`/${APP_BASE_URL}/stake/listing`, {
            state: 'List Stake',
          })
        }
      >
        <ArrowLeftOutlined style={{ fontSize: 20 }} />
      </span>
      <span className=' text-gray-600 font-bold pl-6'>List Stake</span>
    </div>
  );
};
export default BackToList;
