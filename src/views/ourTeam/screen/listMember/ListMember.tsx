import { APP_BASE_URL } from '@/constants';
import { useDeleteMember } from '@/hooks/ourTeam/member/useDeleteMember';
import { useFetchMember } from '@/hooks/ourTeam/member/useFetchMember';
import { Button, Input, Modal, Table, notification } from 'antd';
import { useState } from 'react';
import useAppNavigate from 'hooks/navigate/useAppNavigate';

const MemberList = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const navigate = useAppNavigate();
  const { data, isLoading } = useFetchMember(searchValue);
  const [deleteSelectedId, setDeleteSelectedId] = useState<string>('');
  const members = data?.data;
  const { mutate } = useDeleteMember();
  const showModal = (id: string) => {
    setIsModalOpen(true);
    setDeleteSelectedId(id);
  };

  const handleOk = () => {
    setIsModalOpen(false);
    mutate(deleteSelectedId, {
      onSuccess() {
        notification.success({
          message: 'Deleted successfully',
        });
      },
      onError() {
        notification.error({
          message: 'Delete failed',
        });
      },
    });
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setDeleteSelectedId('');
  };
  const columns = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      rowScope: 'row',
    },
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },

    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Phone',
      dataIndex: 'phoneNumber',
      key: 'phoneNumber',
    },
    {
      title: 'Rule',
      dataIndex: 'role',
      key: 'role',
    },
    {
      dataIndex: 'action',
      key: 'action',
    },
    {
      dataIndex: 'detail',
      key: 'detail',
    },
  ];
  const dataSource = members?.map((member, index) => {
    return {
      key: index,
      serial: index + 1,
      id: member.id,
      name: member.firstName + ' ' + member.lastName,
      email: member.email,
      phoneNumber: member.phoneNumber,
      role: member.role,
      detail: (
        <span
          onClick={() =>
            navigate(`/${APP_BASE_URL}/team/detail/${member.id}`, {
              state: 'Member Detail',
            })
          }
          className='text-blue-500 cursor-pointer'
        >
          Detail
        </span>
      ),
      action: (
        <div className='flex space-x-1'>
          <Button
            onClick={() =>
              navigate(`/${APP_BASE_URL}/team/edit/${member.id}`, {
                state: 'Edit Member',
              })
            }
            type='primary'
          >
            Edit
          </Button>
          <Button
            onClick={() => showModal(String(member.id))}
            type='primary'
            danger
          >
            Delete
          </Button>
        </div>
      ),
    };
  });
  return (
    <div>
      <Input.Search
        style={{ width: 300 }}
        placeholder='Name or Email....'
        enterButton
        allowClear
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
      />
      <div className='mt-3'>
        <Table loading={isLoading} dataSource={dataSource} columns={columns} />
        <Modal
          title='Add social'
          open={isModalOpen}
          onOk={handleOk}
          onCancel={handleCancel}
        >
          Are you sure to delete this member
        </Modal>
      </div>
    </div>
  );
};
export default MemberList;
