import { useParams } from 'react-router-dom';
import StakeForm from '../../forms/FilledForm';
import BackToList from '../../components/BacktoList';
import { Button } from 'antd';
import { APP_BASE_URL } from '@/constants';
import useAppNavigate from 'hooks/navigate/useAppNavigate';

const StakeDetail = () => {
  const { stake_id } = useParams();
  const navigate = useAppNavigate();
  return (
    <>
      <div className='flex  justify-between'>
        <BackToList />
        <Button
          onClick={() =>
            navigate(`/${APP_BASE_URL}/stake/statistic/${stake_id}`, {
              state: 'Statistic Stake',
            })
          }
          style={{ marginRight: '12%' }}
          type='primary'
        >
          Statistics
        </Button>
      </div>

      <div className='flex items-center justify-center  '>
        <StakeForm
          disabled={true}
          stake_id={stake_id as string}
          buttonTitle=''
        />
      </div>
    </>
  );
};

export default StakeDetail;
