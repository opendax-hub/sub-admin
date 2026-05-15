import React, { useCallback, useState } from 'react';
import { Button, Card, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import useAppNavigate from 'hooks/navigate/useAppNavigate';
import _debounce from 'lodash/debounce';
import { useCreatePopup } from '@/hooks/popup/usePopup';
import { POPUP_TYPES } from '../constants/popup-type';
const PopupCreatePopupScreen = () => {
  const navigate = useAppNavigate();
  const [selectedType, setSelectedType] = useState('');

  const createPopupMutation = useCreatePopup();

  const handleCreatePopup = useCallback(
    _debounce(() => {
      createPopupMutation
        .mutateAsync({ type: selectedType })
        .then((res) => {
          message.success('Popup created successfully');
          navigate(`/popup/edit/${res.popupId}`);
        })
        .catch((err) => {
          message.error(`Failed to create popup: ${err.message}`);
        });
    }, 500),
    [createPopupMutation, navigate, selectedType]
  );

  return (
    <div>
      <p>Here you can select the popup type.</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
        {POPUP_TYPES.map(({ key, label, image, description_vi }) => (
          <div key={key} style={{ flex: '1 0 30%', maxWidth: '30%' }}>
            <Card
              hoverable
              cover={<img alt={key} src={image} />}
              onClick={() => setSelectedType(key)}
              style={{
                border: selectedType === key ? '10px solid #ff1818' : 'none',
              }}
            >
              <Card.Meta title={label} description={description_vi} />
            </Card>
          </div>
        ))}
      </div>

      <Button
        onClick={handleCreatePopup}
        icon={<PlusOutlined size={30} />}
        type='primary'
      >
        Create New Popup
      </Button>
    </div>
  );
};

export default PopupCreatePopupScreen;
