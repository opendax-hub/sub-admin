import React, { memo, useCallback, useState } from "react"
import { Button, Form, Input, Modal, notification } from 'antd';
import SelectCurrency from "./SelectCurrency";
import { useCreateReferralReward } from "@/hooks/referrals/reward/useCreateReward";
interface IModalCreateRewardProps {
    show: boolean;
    onHide: () => void;
    id: number;
    refetchRewardConfig: () => void;
}

const ModalCreateReward: React.FC<IModalCreateRewardProps> = ({
    id, show, onHide, refetchRewardConfig
}) => {
    const createReward = useCreateReferralReward();

    const [amount, setAmount] = useState(0);
    const [currencyId, setCurrencyId] = useState('');

    const onOk = useCallback(() => {
        if (!amount) {
            return notification.error({
                message: 'Invalid amount',
            });
        }

        if (!currencyId) {
            return notification.error({
                message: 'Invalid currency',
            });
        }
        createReward.mutate({ amount, currencyId }, {
            onSuccess: () => {
                notification.success({ message: 'Create success' })
                refetchRewardConfig();
                onHide();
                setAmount(0);
                setCurrencyId('');
            },
            onError: () => {
                notification.error({ message: 'Failed' })
            },
        })
    }, [amount, currencyId]);


    return (
        <Modal
            title={`Create reward for TOP: ${id}`}
            centered
            open={show}
            onOk={onOk}
            onCancel={onHide}
            okText='Create'
            okButtonProps={{disabled: !amount || !currencyId }}
        >
            <label htmlFor="amout">Amount</label>
            <Input id="amout" placeholder="Amount" type="number" onChange={e => setAmount(Number(e.target.value))} />
            <hr className="my-3" />
            <label>Currency</label>
            <SelectCurrency  onChange={(value) => setCurrencyId(value)} />
        </Modal>
    )
}

export default memo(ModalCreateReward);