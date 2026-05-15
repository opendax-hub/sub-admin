import React, { useState } from 'react';
import { Table, Checkbox, Button, Modal, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useFetchWinnerList } from '@/hooks/telegram-task/useWinnerList';
import { Winner } from '@/hooks/telegram-task/winner';
import { useSendReward } from '@/hooks/telegram-task/useSendReward';

export interface SelectedWinner {
    uid: string;
    winnerId: string;
}

const REWARD_AMOUNT = 5;

const WinnerList: React.FC = () => {
    const { data, isLoading } = useFetchWinnerList();
    const [selectedWinners, setSelectedWinners] = useState<SelectedWinner[]>([]);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const mutation = useSendReward();

    const handleCheckboxChange = (uid: string, winnerId: string, checked: boolean) => {
        setSelectedWinners((prev) =>
            checked
                ? [...prev, { uid, winnerId }]
                : prev.filter((winner) => !(winner.uid === uid && winner.winnerId === winnerId))
        );
    };

    const showModal = () => {
        setIsModalVisible(true);
    };

    const handleOk = () => {
        mutation.mutate(selectedWinners, {
            onSuccess: () => {
                message.success(`${selectedWinners.length} rewards sent successfully.`);
                setSelectedWinners([]);
                setIsModalVisible(false); // Close the modal on success
            },
            onError: () => {
                message.error('Failed to send rewards. Please try again.');
            },
        });
    };

    const handleCancel = () => {
        setIsModalVisible(false);
    };

    const columns: ColumnsType<Winner> = [
        {
            title: 'Index',
            dataIndex: 'index',
            key: 'index',
            render: (_, __, rowIndex) => rowIndex + 1,
        },
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
        },
        {
            title: 'UID',
            dataIndex: 'uid',
            key: 'uid',
            render:(uid: string)=> <a href={`/tower/users/user-directory/${uid}/balances`}> {uid}</a>

        },
        {
            title: 'Claim Number',
            dataIndex: 'claimNumber',
            key: 'claimNumber',
        },
        {
            title: 'Created At',
            dataIndex: 'createdAt',
            key: 'createdAt',
            render: (date: Date) => new Date(date).toLocaleString(),
        },
        {
            title: 'Is Paid',
            dataIndex: 'isPaid',
            key: 'isPaid',
            render: (isPaid: number) => (isPaid ? 'Yes' : 'No'),
        },
        {
            title: 'Paid At',
            dataIndex: 'updatedAt',
            key: 'updatedAt',
            render: (date: Date, record) => !!record.isPaid ?   new Date(date).toLocaleString() : "-",
        },
        {
            title: (
                <Button
                    type='primary'
                    onClick={showModal}
                    disabled={selectedWinners.length === 0}
                    style={{ marginBottom: 16 }}
                >
                    Send Reward
                </Button>
            ),
            key: 'action',
            render: (_, record) => (
                <Checkbox
                    disabled={!record.uid || !!record.isPaid}
                    onChange={(e) => handleCheckboxChange(record.uid, record.id, e.target.checked)}
                    checked={selectedWinners.some(
                        (winner) => winner.uid === record.uid && winner.winnerId === record.id
                    )}
                />
            ),
        },
    ];

    return (
        <div>
            <Table
                pagination={{ pageSize: 20 }}
                loading={isLoading}
                columns={columns}
                dataSource={data?.data.winners}
                rowKey={(record) => record.id}
            />
            <Modal
                title={`Confirm information`}
                visible={isModalVisible}
                onOk={handleOk}
                onCancel={handleCancel}
                confirmLoading={mutation.isLoading} // Show loading while mutation is in progress
            >
                <p>
                 <strong> Are you sure you want to send total {REWARD_AMOUNT * selectedWinners.length} USDT to {selectedWinners.length} winner(s)?</strong>  
                </p>
            </Modal>
        </div>
    );
};

export default WinnerList;
