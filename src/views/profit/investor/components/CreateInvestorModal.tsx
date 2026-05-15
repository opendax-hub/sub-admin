import React, { useCallback, useMemo, useState } from 'react';
import { Input, Modal, notification } from 'antd';
import { UserOutlined, PercentageOutlined } from '@ant-design/icons';
import { useGetUser } from '@/hooks/profit/charts/useGetUser';
import { useCreateInvestor } from '@/hooks/profit/investor/useCreateInvestor';

const { Search } = Input;

interface CreateInvestorModalProps {
    isOpen: boolean;
    close: () => void;
    refreshInvestorList: () => void;
}

export const CreateInvestorModal: React.FC<CreateInvestorModalProps> = ({
    isOpen,
    close,
    refreshInvestorList,
}) => {
    const [uid, setUID] = useState('');
    const [rate, setRate] = useState(0);
    const user = useGetUser();
    const createInvestor = useCreateInvestor();

    const handleOk = useCallback(() => {
        if (!user.isSuccess || !uid) {
            notification.warn({
                message: `Need to enter valid uid`,
            });
        } else if (Number(rate) <= 0) {
            notification.warn({
                message: `Please set rate larger than 0.`,
            });
        } else {
            createInvestor.mutate(
                {
                    rate: rate,
                    uid: uid,
                },
                {
                    onSuccess: () => {
                        notification.success({ message: 'Create successfully' });
                        refreshInvestorList();
                    },
                    onError: () => {
                        notification.error({ message: 'Create failed' });
                    }
                },

            );
        }
    }, [
        uid,
        rate,
        user,
    ]);

    const handleSearch = useCallback(() => {
        user.mutate(uid, {
            onSuccess: () => {
                notification.success({
                    message: `Search User Successfully`,
                });
            },
            onError: () => {
                notification.warning({
                    message: `User is not exist`,
                });
            }
        });
    }, [user, uid]);

    const handleCancel = useCallback(() => {
        close();
    }, [close]);

    return (
        <div>
            <Modal
                okText='Create'
                title='Create Investor'
                visible={isOpen}
                onOk={handleOk}
                onCancel={handleCancel}
            >
                <div>
                    <label>User: </label>
                    <Search
                        value={uid}
                        onChange={(e) => setUID(e.target.value)}
                        onSearch={handleSearch}
                        size='large'
                        placeholder='Enter UID (ID123456789)'
                        prefix={<UserOutlined />}
                    />
                    {user.data && (
                        <div className='card mt-3'>
                            <div className='card-header'>{user.data.uid}</div>
                            <ul className='list-group list-group-flush'>
                                <li className='list-group-item'>Member ID: {user.data.id}</li>
                                <li className='list-group-item'>Email: {user.data.email}</li>
                                <li className='list-group-item'>
                                    State:{' '}
                                    <span
                                        className={
                                            user.data.state === 'active'
                                                ? 'text-success'
                                                : 'text-danger'
                                        }
                                    >
                                        {user.data.state}
                                    </span>
                                </li>
                                <li className='list-group-item'>Role: {user.data.role}</li>
                            </ul>
                        </div>
                    )}
                </div>
                <div className='mt-3'>
                    <label>Rate: </label>
                    <Input
                        value={rate}
                        onChange={(e) => setRate(Number(e.target.value))}
                        type='number'
                        className='mt-3'
                        size='large'
                        placeholder='Rate'
                        prefix={<PercentageOutlined />}
                    />
                </div>
            </Modal>
        </div>
    );
};
