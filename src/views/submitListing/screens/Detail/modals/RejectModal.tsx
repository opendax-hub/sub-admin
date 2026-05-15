import React, { useState, ChangeEvent } from 'react';
import { Modal, Input, Button } from 'antd';
import {
  IUpdateStatusPayload,
  useUpdateListingStatus,
} from '@/hooks/submitListing/hooks/Listings/useUpdateStatus';

interface RejectModalProps {
  id: number;
  open: boolean;
  reFetch: () => void;
  onClose: () => void;
}

const RejectModal: React.FC<RejectModalProps> = ({ onClose, open, id, reFetch }) => {
  const [reason, setReason] = useState<string>('');
  const { mutateAsync } = useUpdateListingStatus();
  const handleInputChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setReason(event.target.value);
  };

  const handleSubmit = React.useCallback(async () => {
    const updatePayload: IUpdateStatusPayload = {
      listingId: id,
      status: 'reject',
      note: reason,
    };
    await mutateAsync(updatePayload);
    await reFetch();
    onClose();
  }, [id, mutateAsync, onClose, reason]);

  return (
    <Modal
      title='Reject Modal'
      visible={open}
      onCancel={onClose}
      footer={[
        <Button key='cancel' onClick={onClose}>
          Cancel
        </Button>,
        <Button key='ok' type='primary' onClick={handleSubmit}>
          OK
        </Button>,
      ]}
    >
      <Input.TextArea rows={20} value={reason} onChange={handleInputChange} />
    </Modal>
  );
};

export default RejectModal;
