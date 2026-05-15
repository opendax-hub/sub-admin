import { formatDate } from '@/helpers/formatDate';
import { useBanUser } from '@/hooks/security/useBanUser';
import { useFetchBlackList } from '@/hooks/security/useGetBlackList';
import { useUnBanUser } from '@/hooks/security/useUnbanUser';
import {
  Button,
  DatePicker,
  Input,
  Modal,
  Switch,
  Table,
  notification,
} from 'antd';
import { addDays, isWithinInterval } from 'date-fns';
import { Moment } from 'moment';
import { useState } from 'react';
import AppLink from 'components/appLink';

const BackList = () => {
  const [userId, setUserId] = useState('');
  const { data, isLoading } = useFetchBlackList(userId);
  const blackListData = data?.data.users;
  const [dateFilter, setDateFilter] = useState<{
    startDate: Date;
    endDate: Date;
  }>();
  const [open, setOpen] = useState(false);
  const [{ isBannedState, banUserId }, setBanInfo] = useState({
    isBannedState: '',
    banUserId: '',
  });
  const { mutate: banMutate, isLoading: isLoadingBan } = useBanUser();
  const { mutate: unbanMutate, isLoading: isLoadingUnban } = useUnBanUser();
  const handleOk = (isBanned: string, userId: number) => {
    if (isBanned === '0') {
      banMutate(
        { userId },
        {
          onError() {
            notification.error({ message: `Failed` });
            setOpen(false);
            setBanInfo({ isBannedState: '', banUserId: '' });
          },
          onSuccess() {
            notification.success({ message: `Successfully` });
            setOpen(false);
            setBanInfo({ isBannedState: '', banUserId: '' });
          },
        }
      );
    } else {
      unbanMutate(
        { userId },
        {
          onError() {
            notification.error({ message: `Failed` });
            setOpen(false);
            setBanInfo({ isBannedState: '', banUserId: '' });
          },
          onSuccess() {
            notification.success({ message: `Successfully` });
            setOpen(false);
            setBanInfo({ isBannedState: '', banUserId: '' });
          },
        }
      );
    }
  };
  const columns = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      key: 'serial',
    },
    {
      title: 'UserID',
      dataIndex: 'userId',
      key: 'userId',
    },
    {
      title: 'UID',
      dataIndex: 'uid',
      key: 'uid',
      render: (text: string) => {
        return   <a href={`/tower/users/user-directory/${text}/main`}>
        {text}
      </a>
      },
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Time',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: 'IP',
      dataIndex: 'ip',
      key: 'ip',
    },
    {
      title: 'Country',
      dataIndex: 'userIpCountry',
      key: 'country',
      render: (text: string) => {
        return <div>{text || '-'}</div>;
      },
    },
    {
      title: 'action',
      dataIndex: 'action',
      key: 'action',
    },
  ];
  const isBanMode = (isBanned: string) => {
    return isBanned === '0' ? true : false;
  };
  const handleBan = (userId: string, isBanned: string) => {
    setOpen(true);
    setBanInfo({ isBannedState: isBanned, banUserId: userId + '' });
  };
  const handleCancel = () => {
    setOpen(false);
    setBanInfo({ isBannedState: '', banUserId: '' });
  };
  const filterData = dateFilter
    ? blackListData?.filter((bannedUser) =>
        isWithinInterval(new Date(bannedUser.createdAt), {
          start: addDays(dateFilter.startDate, -1),
          end: dateFilter.endDate,
        })
      )
    : blackListData;
  const dataSource = filterData?.map((bannedUser, index) => {
    const { email, uid, userId, createdAt, isBanned, userIp, userIpCountry } = bannedUser;
    return {
      key: index,
      serial: index + 1,
      userId,
      uid,
      email,
      createdAt: formatDate(new Date(createdAt)),
      ip: <AppLink to={`/check-user/detail/${userIp}`}>{userIp}</AppLink>,
      userIpCountry,
      action: (
        <Button onClick={() => handleBan(userId, isBanned)} type='primary'>
          {isBanMode(String(isBanned)) ? 'Ban' : 'Unban'}
        </Button>
      ),
    };
  });
  const { RangePicker } = DatePicker;
  const handleDatePicker = (value: Moment[]) => {
    const [start, end] = value;
    setDateFilter({ startDate: start.toDate(), endDate: end.toDate() });
  };
  return (
    <div>
      <Modal
        title='Confirm'
        open={open}
        onOk={() => handleOk(String(isBannedState), Number(banUserId))}
        confirmLoading={
          isBanMode(String(isBannedState)) ? isLoadingBan : isLoadingUnban
        }
        onCancel={handleCancel}
      >
        <p>
          Are you sure to {isBanMode(String(isBannedState)) ? 'Ban' : 'Unban'}{' '}
          user {banUserId}{' '}
        </p>
      </Modal>
      <div className='flex justify-between mb-3'>
        <Input.Search
          style={{ width: 300 }}
          onChange={(e) => setUserId(e.target.value)}
          placeholder='Enter user id to search...'
          enterButton
          allowClear
        />
        <RangePicker
          onChange={(value) => handleDatePicker(value as Moment[])}
          allowClear={false}
        />
      </div>

      <Table columns={columns} dataSource={dataSource} loading={isLoading} />
    </div>
  );
};
export default BackList;
