import { useState } from 'react';
import { Table, Input } from 'antd';
import { useFetchSocialMember } from '@/hooks/security/useListSocialMembers';

const ListTeleMember = () => {
    const [searchQuery, setSearchQuery] = useState('');

    const data = useFetchSocialMember()?.data?.data;
    const allUsers = [
        ...(Array.isArray(data?.tele) ? data.tele : [])
    ];

    const filteredData = allUsers?.filter((user) =>
        user.email.toLowerCase().includes(searchQuery.toLowerCase().trim())
    );

    const columns = [
        {
            title: 'Serial',
            dataIndex: 'serial',
            key: 'serial',
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: 'Country',
            dataIndex: 'country',
            key: 'country',
        },
        {
            title: 'Join Time',
            dataIndex: 'createdAt',
            key: 'createdAt',
            render: (text: string) => (
                <span>{new Date(text).toLocaleDateString() + " " + new Date(text).toLocaleTimeString() }</span>
            ),
        },
        {
            title: 'Tele Username',
            dataIndex: 'teleUserName',
            key: 'teleUserName',
            render: (text: string, record: any) => (
                record.teleUserName ? <span>{record.teleUserName}</span> : "-"
            ),
        },

    ];

    return (
        <div>
            <div className="flex justify-between mb-3">
                <Input.Search
                    style={{ width: 300 }}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Enter email to search..."
                    enterButton
                    allowClear
                />
            </div>

            <Table
                columns={columns}
                dataSource={filteredData?.map((user, index) => ({
                    key: index,
                    serial: index + 1,
                    ...user,
                }))}
                pagination={false}
            />
        </div>
    );
};

export default ListTeleMember;
