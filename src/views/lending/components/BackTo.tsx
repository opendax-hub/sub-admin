import { ArrowLeftOutlined } from '@ant-design/icons';
import { memo } from 'react';
import useAppNavigate from 'hooks/navigate/useAppNavigate';
type Props = {
  path: string;
  title: string;
};
const BackTo = ({ path, title }: Props) => {
  const navigate = useAppNavigate();
  return (
    <div>
      <span
        className='text-gray-600 font-bold'
        onClick={() =>
          navigate(path, {
            state: title,
          })
        }
      >
        <ArrowLeftOutlined style={{ fontSize: 20 }} />
      </span>
      <span className=' text-gray-600 font-bold pl-6'>{title}</span>
    </div>
  );
};
export default memo(BackTo);
