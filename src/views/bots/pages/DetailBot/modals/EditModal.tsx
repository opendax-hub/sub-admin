import { useUpdateIntialTotal } from '@/hooks/bot/hooks/bots/useUpdateInitialTotal';
import { BotWallet } from '@/hooks/bot/model/bot';
import { Input, Modal, notification } from 'antd';
import React, { FC, useCallback, useEffect } from 'react';

interface EditModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  editableBotWallet?: BotWallet;
  refetch: () => void;
}

export const EditModal: FC<EditModalProps> = ({
  open,
  setOpen,
  editableBotWallet,
  refetch,
}) => {
  const [value, setValue] = React.useState<number>(
    Number(editableBotWallet?.initialTotal)
  );

  const updateMutation = useUpdateIntialTotal();

  const handleUpdate = useCallback(() => {
    if (editableBotWallet?.currencyId && value) {
      updateMutation.mutate(
        {
          currencyId: editableBotWallet?.currencyId,
          initialTotal: value,
          memberId: editableBotWallet?.botsId,
        },
        {
          onSuccess: () => {
            setOpen(false);
            refetch();
            notification.success({ message: 'Update successfully' });
          },
        }
      );
    }
  }, [
    editableBotWallet?.currencyId,
    editableBotWallet?.botsId,
    value,
    updateMutation,
    setOpen,
    refetch,
  ]);

  const handleInputChange = useCallback(
    (e) => {
      if (!e.target.value) {
        setValue(Number(editableBotWallet?.initialTotal));
      } else {
        setValue(Number(e.target.value));
      }
    },
    [editableBotWallet]
  );

  useEffect(() => {
    if (
      editableBotWallet?.initialTotal &&
      Number(value) !== Number(editableBotWallet?.initialTotal)
    ) {
      setValue(Number(editableBotWallet?.initialTotal));
    }
  }, [editableBotWallet]);

  return (
    <>
      <Modal
        title='Edit intial TOTAL'
        centered
        open={open}
        onOk={handleUpdate}
        onCancel={() => setOpen(false)}
        width={500}
      >
        <Input
          type='number'
          value={value}
          addonBefore={editableBotWallet?.currencyId?.toUpperCase()}
          defaultValue={editableBotWallet?.initialTotal}
          required
          onChange={handleInputChange}
        />
      </Modal>
    </>
  );
};
