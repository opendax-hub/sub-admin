import { APP_BASE_URL } from '@/constants';
import { Button } from 'antd';
import useAppNavigate from 'hooks/navigate/useAppNavigate';

type Props = { id: number; showModal: (id: string) => void };

const TableAction = ({ id, showModal }: Props) => {
  const navigate = useAppNavigate();
  return (
    <div className='flex items-center gap-2'>
      <Button
        onClick={() =>
          navigate(`/${APP_BASE_URL}/stake/edit/${id}`, {
            state: 'Edit Stake',
          })
        }
        type='primary'
      >
        Edit
      </Button>

      <Button onClick={() => showModal(String(id))} type='primary' danger>
        Delete
      </Button>
    </div>
  );
};
export default TableAction;
