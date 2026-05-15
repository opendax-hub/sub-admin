import PopupList from '../components/popup-list';
import { Button, Card, Input, Space } from 'antd';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { useGetPopupList } from '@/hooks/popup/usePopup';
import { useCallback } from 'react';
import useAppNavigate from 'hooks/navigate/useAppNavigate';

// Main Component to Render Popups
const PopupListScreen = () => {
  const navigate = useAppNavigate();
  const { data: popups = [], refetch, isFetching } = useGetPopupList();

  const handleCreatePopup = useCallback(() => {
    navigate('/popup/create-popup');
  }, [navigate]);

  return (
    <>
      <Card className='bg-white'>
        <div className='d-flex flex-row gap-3 justify-between items-center'>
          <Space.Compact size='large'>
            <Input
              addonBefore={<SearchOutlined />}
              placeholder='Search Campaign'
            />
          </Space.Compact>
          {/* Add dropdown for select popup type */}

          <Button
            onClick={handleCreatePopup}
            icon={<PlusOutlined size={30} />}
            type='primary'
          >
            Create New Popup
          </Button>
        </div>
      </Card>
      <div className='d-flex flex-row gap-3 justify-between items-center'>
        <h5>Total Popups: {popups.length}</h5>
      </div>

      <Card className='bg-white'>
        <PopupList loading={isFetching} popups={popups} refetch={refetch} />
      </Card>
    </>
  );
};

export default PopupListScreen;
